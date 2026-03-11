function extractJsonObject(text) {
  if (!text) return null;
  const trimmed = String(text).trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function pickContentText(data) {
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part?.text === 'string' ? part.text : ''))
      .filter(Boolean)
      .join('\n');
  }
  return '';
}

function fromParsedObject(parsed) {
  const rawItems = [];
  if (Array.isArray(parsed)) rawItems.push(...parsed);
  if (parsed && typeof parsed === 'object') {
    if (Array.isArray(parsed.items)) rawItems.push(...parsed.items);
    if (Array.isArray(parsed.ingredients)) rawItems.push(...parsed.ingredients);
  }
  return rawItems;
}

function normalizeWhitelist(ingredients) {
  if (!Array.isArray(ingredients)) return [];
  return [...new Set(
    ingredients
      .map((item) => String(item || '').trim().toLowerCase())
      .filter(Boolean)
  )];
}

function normalizeModelList(value) {
  if (!value) return [];
  return [...new Set(
    String(value)
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  )];
}

function pickFromRawItems(rawItems, whitelist) {
  const picked = new Set();
  rawItems.forEach((item) => {
    const label =
      typeof item === 'string'
        ? item
        : (item && typeof item === 'object' ? (item.ingredient || item.name || item.item || item.label || '') : '');
    const normalized = String(label || '').trim().toLowerCase();
    if (!normalized || !whitelist.includes(normalized)) return;
    picked.add(normalized);
  });
  return picked;
}

function pickByTextFallback(text, whitelist) {
  const picked = new Set();
  const normalizedText = String(text || '').toLowerCase();
  if (!normalizedText) return picked;
  const candidates = [...whitelist].sort((a, b) => b.length - a.length);
  candidates.forEach((candidate) => {
    const escaped = candidate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, 'i');
    if (regex.test(normalizedText)) picked.add(candidate);
  });
  return picked;
}

async function runVisionRequest({ token, model, imageBase64, whitelist }) {
  const prompt =
    `You are a fridge ingredient detector. ` +
    `Only use this canonical ingredient list: ${whitelist.join(', ')}. ` +
    `Return strict JSON object only in this shape: {"items":["name1","name2"]}. ` +
    `If unsure, exclude the ingredient.`;

  const body = {
    model,
    temperature: 0,
    max_tokens: 120,
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
        ]
      }
    ]
  };

  const endpoints = ['https://router.huggingface.co/v1/chat/completions'];

  let lastErr = null;
  for (const endpoint of endpoints) {
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });
      if (!resp.ok) {
        const errText = await resp.text();
        throw new Error(`hf_http_${resp.status}:${errText.slice(0, 400)}`);
      }
      const data = await resp.json();
      const contentText = pickContentText(data);
      let parsed = null;
      try {
        parsed = JSON.parse(contentText);
      } catch {
        parsed = extractJsonObject(contentText);
      }
      const rawItems = fromParsedObject(parsed);
      let picked = pickFromRawItems(rawItems, whitelist);
      if (!picked.size) picked = pickByTextFallback(contentText, whitelist);
      return [...picked].sort((a, b) => a.localeCompare(b));
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('hf_request_failed');
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'method_not_allowed' })
    };
  }

  try {
    const token = process.env.HUGGINGFACE_API_TOKEN;
    if (!token) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'missing_huggingface_api_token' })
      };
    }

    const model = process.env.HF_VISION_MODEL || 'Qwen/Qwen2.5-VL-3B-Instruct';
    const fallbackModel =
      process.env.HF_VISION_FALLBACK_MODEL || 'meta-llama/Llama-3.2-11B-Vision-Instruct';
    const configuredModels = normalizeModelList(process.env.HF_VISION_MODELS);
    const modelCandidates = [...new Set([
      ...configuredModels,
      model,
      fallbackModel,
      'Qwen/Qwen2-VL-2B-Instruct',
      'HuggingFaceTB/SmolVLM-Instruct'
    ])];
    const payload = JSON.parse(event.body || '{}');
    const imageBase64 = String(payload.imageBase64 || '').trim();
    const whitelist = normalizeWhitelist(payload.ingredients);

    if (!imageBase64) {
      return { statusCode: 400, body: JSON.stringify({ error: 'missing_image' }) };
    }
    if (!whitelist.length) {
      return { statusCode: 400, body: JSON.stringify({ error: 'missing_ingredients_whitelist' }) };
    }

    let items = [];
    let lastErr = null;
    for (const candidateModel of modelCandidates) {
      try {
        items = await runVisionRequest({
          token,
          model: candidateModel,
          imageBase64,
          whitelist
        });
        lastErr = null;
        break;
      } catch (err) {
        lastErr = err;
      }
    }
    if (lastErr) {
      throw new Error(String(lastErr?.message || 'all_models_failed'));
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ items })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'scan_failed',
        details: String(error?.message || 'unknown_error')
      })
    };
  }
};
