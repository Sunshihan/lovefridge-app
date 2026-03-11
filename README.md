# Mom's Fridge

Refactored MVP based on the attached product specification.

## Run

From `/Users/hannahsun/Documents/Playground`:

```bash
python3 -m http.server 4173
```

Open:

- http://localhost:4173

## Deployed Fridge Scan (Hugging Face, open-source model)

Photo scan now uses a Netlify serverless function:

- `/.netlify/functions/scan-fridge`

Set these Netlify environment variables:

- `HUGGINGFACE_API_TOKEN` (required)
- `HF_VISION_MODEL` (optional, default: `Qwen/Qwen2.5-VL-3B-Instruct`)

Notes:

- On plain `python3 -m http.server`, Netlify functions are not available.
- For local function testing, use Netlify CLI (`netlify dev`).

## MVP scope implemented

- Promise screen: `Know what to cook and what to buy.`
- Personal Dish Library: select 3-5 dishes.
- Fridge Inventory: quick-tap current ingredients.
- Home CTA: `What should I cook today?`
- Meal recommendation logic:
  - compares dish ingredients to fridge inventory
  - computes match score
  - ranks by highest score
  - shows missing ingredients
- Auto Shopping List:
  - add missing ingredients from recommendation
  - mark shopping items checked/unchecked

## Data model in code

- `Dish`: `id`, `name`, `ingredients[]`
- `FridgeItem`: ingredient name in `state.fridgeInventory`
- `ShoppingItem`: `ingredient_name`, `checked`

## Success metric tracked

Primary metric from spec is persisted in localStorage:

- Daily `What should I cook today?` button usage count
