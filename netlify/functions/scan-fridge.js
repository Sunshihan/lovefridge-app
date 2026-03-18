function normalizeWhitelist(ingredients) {
  if (!Array.isArray(ingredients)) return [];
  return [...new Set(
    ingredients
      .map((item) => String(item || '').trim().toLowerCase())
      .filter(Boolean)
  )];
}

const INGREDIENT_ALIAS = {
  eggs: 'egg',
  tomatoes: 'tomato',
  potatoes: 'potato',
  cucumbers: 'cucumber',
  mushrooms: 'mushroom',
  carrots: 'carrot',
  cheeses: 'cheese',
  scallion: 'green onion',
  scallions: 'green onion',
  'spring onion': 'green onion',
  'spring onions': 'green onion',
  peppers: 'green pepper',
  'bell pepper': 'green pepper',
  'bell peppers': 'green pepper',
  capsicum: 'green pepper',
  broccoli: 'broccoli',
  spinach: 'spinach',
  onion: 'onion',
  garlic: 'garlic',
  ginger: 'ginger',
  tofu: 'tofu',
  fish: 'fish',
  chicken: 'chicken',
  beef: 'beef',
  pork: 'pork',
  lamb: 'lamb',
  rice: 'rice',
  milk: 'milk',
  egg: 'egg',
  tomato: 'tomato',
  potato: 'potato',
  cucumber: 'cucumber',
  mushroom: 'mushroom',
  carrot: 'carrot',
  cheese: 'cheese',
  'green onion': 'green onion',
  'green pepper': 'green pepper',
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
  '\u7f8a\u8089': 'lamb',
  '\u725b\u8089': 'beef',
  '\u732a\u8089': 'pork',
  '\u83e0\u83dc': 'spinach',
  '\u897f\u5170\u82b1': 'broccoli'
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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetries(url, options, { attempts = 3, baseDelayMs = 600 } = {}) {
  let lastResp = null;
  let lastErr = null;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const resp = await fetch(url, options);
      if (resp.ok) return resp;
      lastResp = resp;
      if (resp.status === 429 || resp.status >= 500) {
        if (i < attempts - 1) await sleep(baseDelayMs * (i + 1));
        continue;
      }
      return resp;
    } catch (error) {
      lastErr = error;
      if (i < attempts - 1) await sleep(baseDelayMs * (i + 1));
    }
  }
  if (lastResp) return lastResp;
  throw lastErr || new Error('google_vision_network_failed');
}

function pickFromVisionResponse(response, whitelist) {
  const whitelistSet = new Set(whitelist);
  const picked = new Set();

  const texts = [];
  (response?.labelAnnotations || []).forEach((entry) => {
    if (!entry?.description) return;
    const score = Number(entry.score || 0);
    if (score < 0.2) return;
    texts.push(entry.description);
  });

  (response?.localizedObjectAnnotations || []).forEach((entry) => {
    if (!entry?.name) return;
    const score = Number(entry.score || 0);
    if (score < 0.2) return;
    texts.push(entry.name);
  });

  (response?.webDetection?.bestGuessLabels || []).forEach((entry) => {
    if (entry?.label) texts.push(entry.label);
  });

  (response?.webDetection?.webEntities || []).forEach((entry) => {
    if (!entry?.description) return;
    const score = Number(entry.score || 0);
    if (score < 0.2) return;
    texts.push(entry.description);
  });

  const ocrText = String(response?.fullTextAnnotation?.text || '').trim();
  if (ocrText) texts.push(ocrText);

  texts.forEach((text) => {
    const normalized = normalizeIngredientLabel(text, whitelistSet);
    if (normalized) picked.add(normalized);

    // Phrase-level fallback: match aliases/ingredients appearing inside longer labels.
    const normalizedText = normalizeText(text);
    const candidates = [...new Set([...whitelist, ...Object.keys(INGREDIENT_ALIAS)])]
      .sort((a, b) => b.length - a.length);
    candidates.forEach((candidateRaw) => {
      const candidate = normalizeText(candidateRaw);
      if (!candidate) return;
      const escaped = candidate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, 'i');
      if (!regex.test(normalizedText)) return;
      const canonical = normalizeIngredientLabel(candidate, whitelistSet);
      if (canonical) picked.add(canonical);
    });
  });

  // Heuristic fallback for generic vision labels (improves recall on clean fridge photos).
  if (!picked.size && texts.length) {
    const haystack = normalizeText(texts.join(' '));
    const addIfAllowed = (name) => {
      if (whitelistSet.has(name)) picked.add(name);
    };

    if (/(pepper|capsicum)/i.test(haystack)) addIfAllowed('green pepper');
    if (/(tomato)/i.test(haystack)) addIfAllowed('tomato');
    if (/(mushroom|fungi|fungus)/i.test(haystack)) addIfAllowed('mushroom');
    if (/(carrot)/i.test(haystack)) addIfAllowed('carrot');
    if (/(broccoli)/i.test(haystack)) addIfAllowed('broccoli');
    if (/(onion|scallion|spring onion)/i.test(haystack)) addIfAllowed('green onion');
    if (/(leafy|leaf|green vegetable|cabbage|bok choy|spinach)/i.test(haystack)) {
      addIfAllowed('spinach');
      addIfAllowed('bok choy');
      addIfAllowed('napa cabbage');
    }

    // If still generic only, seed a tiny common-produce shortlist.
    if (!picked.size && /(vegetable|produce|food|fresh|refrigerator|fridge)/i.test(haystack)) {
      ['green pepper', 'tomato', 'mushroom', 'carrot', 'onion'].forEach((name) => addIfAllowed(name));
    }
  }

  return [...picked].sort((a, b) => a.localeCompare(b));
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'method_not_allowed' })
    };
  }

  try {
    const apiKey = process.env.GOOGLE_VISION_API_KEY;
    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'missing_google_vision_api_key' })
      };
    }

    const payload = JSON.parse(event.body || '{}');
    const imageBase64 = String(payload.imageBase64 || '').trim();
    const whitelist = normalizeWhitelist(payload.ingredients);

    if (!imageBase64) {
      return { statusCode: 400, body: JSON.stringify({ error: 'missing_image' }) };
    }
    if (!whitelist.length) {
      return { statusCode: 400, body: JSON.stringify({ error: 'missing_ingredients_whitelist' }) };
    }

    const url = `https://vision.googleapis.com/v1/images:annotate?key=${encodeURIComponent(apiKey)}`;
    const requestBody = {
      requests: [
        {
          image: { content: imageBase64 },
          features: [
            { type: 'LABEL_DETECTION', maxResults: 30 },
            { type: 'OBJECT_LOCALIZATION', maxResults: 30 },
            { type: 'WEB_DETECTION', maxResults: 10 }
          ]
        }
      ]
    };

    const resp = await fetchWithRetries(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    }, { attempts: 3, baseDelayMs: 700 });

    if (!resp.ok) {
      const errText = await resp.text();
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: 'google_vision_http_error',
          details: `google_vision_http_${resp.status}:${errText.slice(0, 400)}`
        })
      };
    }

    const data = await resp.json();
    const response = Array.isArray(data?.responses) ? data.responses[0] : null;
    if (!response) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'google_vision_invalid_response' })
      };
    }
    if (response.error) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: 'google_vision_error',
          details: `${response.error.code || ''}:${response.error.message || ''}`.trim()
        })
      };
    }

    const items = pickFromVisionResponse(response, whitelist);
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
