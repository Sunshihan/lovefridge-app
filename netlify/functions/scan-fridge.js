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

const INGREDIENT_ALIAS = {
  eggs: 'egg',
  tomatoes: 'tomato',
  potatoes: 'potato',
  peppers: 'green pepper',
  'bell pepper': 'green pepper',
  'bell peppers': 'green pepper',
  capsicum: 'green pepper',
  cucumbers: 'cucumber',
  mushrooms: 'mushroom',
  carrots: 'carrot',
  cheeses: 'cheese',
  scallion: 'green onion',
  scallions: 'green onion',
  'spring onion': 'green onion',
  'spring onions': 'green onion',
  'bok choi': 'bok choy',
  'pork rib': 'pork ribs',
  'pork ribs': 'pork ribs',
  garlics: 'garlic',
  'ground beef': 'beef',
  'beef briskets': 'beef brisket',
  fishes: 'fish',
  'chicken wing': 'chicken wings',
  'chicken wings': 'chicken wings',
  'green beans': 'green beans',
  'green bean': 'green beans',
  'napa cabbages': 'napa cabbage',
  'napa cabbage': 'napa cabbage',
  tofu: 'tofu',
  'ground pork': 'ground pork',
  ginger: 'ginger',
  rice: 'rice',
  chicken: 'chicken',
  onion: 'onion',
  milk: 'milk',
  spinach: 'spinach',
  eggplant: 'eggplant',
  lamb: 'lamb',
  pork: 'pork',
  beef: 'beef',
  fish: 'fish',
  tomato: 'tomato',
  egg: 'egg',
  potato: 'potato',
  cucumber: 'cucumber',
  mushroom: 'mushroom',
  carrot: 'carrot',
  cheese: 'cheese',
  'green onion': 'green onion',
  'green pepper': 'green pepper',
  'bok choy': 'bok choy',
  'beef brisket': 'beef brisket',
  'pork ribs': 'pork ribs',
  '\u9e21\u86cb': 'egg',
  '\u756a\u8304': 'tomato',
  '\u897f\u7ea2\u67ff': 'tomato',
  '\u571f\u8c46': 'potato',
  '\u9752\u6912': 'green pepper',
  '\u9ec4\u74dc': 'cucumber',
  '\u9999\u83c7': 'mushroom',
  '\u80e1\u841d\u535c': 'carrot',
  '\u6d0b\u8471': 'onion',
  '\u7c73\u996d': 'rice',
  '\u725b\u5976': 'milk',
  '\u5927\u849c': 'garlic',
  '\u59dc': 'ginger',
  '\u8461': 'green onion',
  '\u8c46\u8150': 'tofu',
  '\u9c7c': 'fish',
  '\u6392\u9aa8': 'pork ribs',
  '\u7f8a\u8089': 'lamb',
  '\u725b\u8089': 'beef',
  '\u725b\u8169': 'beef brisket',
  '\u9e21\u7fc5': 'chicken wings',
  '\u5c0f\u767d\u83dc': 'bok choy',
  '\u767d\u83dc': 'napa cabbage',
  '\u83e0\u83dc': 'spinach',
  '\u8304\u5b50': 'eggplant',
  '\u56db\u5b63\u8c46': 'green beans',
  '\u732a\u8089': 'pork',
  '\u732a\u8089\u672b': 'ground pork'
};

function normalizeText(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/[_/\\]+/g, ' ')
    .replace(/[.,;:!?()[\]{}"'`~@#$%^&*+=<>|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeIngredientLabel(raw, whitelistSet) {
  const text = normalizeText(raw);
  if (!text) return '';
  if (whitelistSet.has(text)) return text;
  if (INGREDIENT_ALIAS[text] && whitelistSet.has(INGREDIENT_ALIAS[text])) return INGREDIENT_ALIAS[text];

  const singular = text.endsWith('es')
    ? text.slice(0, -2)
    : (text.endsWith('s') ? text.slice(0, -1) : text);
  if (whitelistSet.has(singular)) return singular;
  if (INGREDIENT_ALIAS[singular] && whitelistSet.has(INGREDIENT_ALIAS[singular])) return INGREDIENT_ALIAS[singular];
  return '';
}

function chunkArray(list, size) {
  const chunks = [];
  for (let i = 0; i < list.length; i += size) {
    chunks.push(list.slice(i, i + size));
  }
  return chunks;
}

function pickFromRawItems(rawItems, whitelist) {
  const picked = new Set();
  const whitelistSet = new Set(whitelist);
  rawItems.forEach((item) => {
    const label =
      typeof item === 'string'
        ? item
        : (item && typeof item === 'object' ? (item.ingredient || item.name || item.item || item.label || '') : '');
    const normalized = normalizeIngredientLabel(label, whitelistSet);
    if (!normalized) return;
    picked.add(normalized);
  });
  return picked;
}

function pickByTextFallback(text, whitelist) {
  const picked = new Set();
  const normalizedText = normalizeText(text);
  if (!normalizedText) return picked;
  const whitelistSet = new Set(whitelist);
  const aliasTerms = Object.keys(INGREDIENT_ALIAS);
  const candidates = [...new Set([...whitelist, ...aliasTerms])].sort((a, b) => b.length - a.length);
  candidates.forEach((candidateRaw) => {
    const candidate = normalizeText(candidateRaw);
    if (!candidate) return;
    const escaped = candidate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, 'i');
    if (!regex.test(normalizedText)) return;
    const canonical = normalizeIngredientLabel(candidate, whitelistSet);
    if (canonical) picked.add(canonical);
  });
  return picked;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetries(url, options, { attempts = 3, baseDelayMs = 700 } = {}) {
  let lastResp = null;
  let lastErr = null;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const resp = await fetch(url, options);
      if (resp.ok) return resp;
      lastResp = resp;
      // Retry temporary availability/rate issues.
      if (resp.status === 429 || resp.status === 503 || resp.status === 504) {
        if (i < attempts - 1) await sleep(baseDelayMs * (i + 1));
        continue;
      }
      return resp;
    } catch (err) {
      lastErr = err;
      if (i < attempts - 1) await sleep(baseDelayMs * (i + 1));
    }
  }
  if (lastResp) return lastResp;
  throw lastErr || new Error('network_failed');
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
      const resp = await fetchWithRetries(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          'x-wait-for-model': 'true'
        },
        body: JSON.stringify(body)
      }, { attempts: 3, baseDelayMs: 800 });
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

async function runCaptionRouterRequest({ token, model, imageBase64, whitelist }) {
  const endpoint = `https://router.huggingface.co/hf-inference/models/${encodeURIComponent(model)}`;
  const resp = await fetchWithRetries(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/octet-stream',
      'x-wait-for-model': 'true'
    },
    body: Buffer.from(imageBase64, 'base64')
  }, { attempts: 3, baseDelayMs: 800 });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`hf_caption_http_${resp.status}:${errText.slice(0, 400)}`);
  }

  const data = await resp.json();
  const textCandidates = [];
  if (Array.isArray(data)) {
    data.forEach((entry) => {
      if (typeof entry?.generated_text === 'string') textCandidates.push(entry.generated_text);
      if (typeof entry?.summary_text === 'string') textCandidates.push(entry.summary_text);
      if (typeof entry?.label === 'string') textCandidates.push(entry.label);
    });
  } else if (data && typeof data === 'object') {
    if (typeof data.generated_text === 'string') textCandidates.push(data.generated_text);
    if (typeof data.summary_text === 'string') textCandidates.push(data.summary_text);
    if (typeof data.label === 'string') textCandidates.push(data.label);
  } else if (typeof data === 'string') {
    textCandidates.push(data);
  }

  const picked = new Set();
  textCandidates.forEach((text) => {
    pickByTextFallback(text, whitelist).forEach((item) => picked.add(item));
  });
  return [...picked].sort((a, b) => a.localeCompare(b));
}

async function runImageClassificationRouterRequest({ token, model, imageBase64, whitelist }) {
  const endpoint = `https://router.huggingface.co/hf-inference/models/${encodeURIComponent(model)}`;
  const resp = await fetchWithRetries(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/octet-stream',
      'x-wait-for-model': 'true'
    },
    body: Buffer.from(imageBase64, 'base64')
  }, { attempts: 3, baseDelayMs: 800 });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`hf_cls_http_${resp.status}:${errText.slice(0, 400)}`);
  }

  const data = await resp.json();
  const textCandidates = [];
  if (Array.isArray(data)) {
    data.forEach((entry) => {
      if (typeof entry?.label === 'string') textCandidates.push(entry.label);
    });
  } else if (data && typeof data === 'object' && typeof data.label === 'string') {
    textCandidates.push(data.label);
  }

  const picked = new Set();
  textCandidates.forEach((text) => {
    pickByTextFallback(text, whitelist).forEach((item) => picked.add(item));
  });
  return [...picked].sort((a, b) => a.localeCompare(b));
}

async function runChecklistVisionRequest({ token, model, imageBase64, whitelist }) {
  const endpoint = 'https://router.huggingface.co/v1/chat/completions';
  const whitelistSet = new Set(whitelist);
  const groups = chunkArray(whitelist, 8);
  const all = new Set();

  for (const group of groups) {
    const prompt =
      `From this ingredient list only: ${group.join(', ')}. ` +
      `Which items are visible or likely present in the fridge image (including partial views)? ` +
      `Prefer recall over precision for home-cooking ingredients. ` +
      `Return strict JSON only: {"items":["name"]}. If none, return {"items":[]}.`;
    const body = {
      model,
      temperature: 0,
      max_tokens: 80,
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

    const resp = await fetchWithRetries(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'x-wait-for-model': 'true'
      },
      body: JSON.stringify(body)
    }, { attempts: 2, baseDelayMs: 600 });

    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`hf_checklist_http_${resp.status}:${errText.slice(0, 280)}`);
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
    const picked = pickFromRawItems(rawItems, whitelist);
    if (!picked.size && contentText) {
      pickByTextFallback(contentText, whitelist).forEach((item) => picked.add(item));
    }
    picked.forEach((label) => {
      const normalized = normalizeIngredientLabel(label, whitelistSet);
      if (normalized) all.add(normalized);
    });
  }

  return [...all].sort((a, b) => a.localeCompare(b));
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
    const captionModels = normalizeModelList(process.env.HF_CAPTION_MODELS).length
      ? normalizeModelList(process.env.HF_CAPTION_MODELS)
      : ['Salesforce/blip-image-captioning-base', 'nlpconnect/vit-gpt2-image-captioning'];
    const classifierModels = normalizeModelList(process.env.HF_IMAGE_CLASSIFIER_MODELS).length
      ? normalizeModelList(process.env.HF_IMAGE_CLASSIFIER_MODELS)
      : ['google/vit-base-patch16-224', 'microsoft/resnet-50'];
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
      let captionErr = null;
      for (const captionModel of captionModels) {
        try {
          items = await runCaptionRouterRequest({
            token,
            model: captionModel,
            imageBase64,
            whitelist
          });
          captionErr = null;
          break;
        } catch (err) {
          captionErr = err;
        }
      }
      if (captionErr) {
        let clsErr = null;
        for (const classifierModel of classifierModels) {
          try {
            items = await runImageClassificationRouterRequest({
              token,
              model: classifierModel,
              imageBase64,
              whitelist
            });
            clsErr = null;
            break;
          } catch (err) {
            clsErr = err;
          }
        }
        if (clsErr) {
          throw new Error(
            `vision=${String(lastErr?.message || 'unknown')};caption=${String(captionErr?.message || 'unknown')};classification=${String(clsErr?.message || 'unknown')}`
          );
        }
      }
    }

    if (!items.length) {
      let checklistErr = null;
      const checklistModels = [...new Set(['HuggingFaceTB/SmolVLM-Instruct', ...modelCandidates])].slice(0, 3);
      for (const checklistModel of checklistModels) {
        try {
          items = await runChecklistVisionRequest({
            token,
            model: checklistModel,
            imageBase64,
            whitelist
          });
          checklistErr = null;
          if (items.length) break;
        } catch (err) {
          checklistErr = err;
        }
      }
      if (checklistErr && !items.length) {
        // Keep successful empty detection semantics if checklist also cannot improve.
      }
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
