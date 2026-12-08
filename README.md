# LoveFridge

## System Overview

LoveFridge is a mobile-first household meal-planning app that helps users decide what to cook, understand which ingredients they already have, and turn missing ingredients into an actionable shopping list. Users can maintain home recipes and fridge inventory, generate a date-specific plan for one or more dishes, move shortages into shopping, mark purchases back into inventory, and optionally scan a fridge photo to reduce manual ingredient entry. The app addresses the recurring problem of coordinating recipes, available food, meal decisions, and grocery needs across separate tools or memory.

## Prerequisites & Dependencies

Required software:

- **Git 2.30+** for cloning the repository.
- **Node.js 18+** (Node.js 20 LTS recommended) for Netlify Functions and local backend execution.
- **npm 9+**, included with supported Node.js releases.
- **Netlify CLI 17+** for running the frontend and serverless backend together locally.
- **Python 3.8+** only if you want to run the frontend without the scan backend.
- A current browser with ES modules, `fetch`, `sessionStorage`, and modern CSS support. Current Chrome, Safari, Firefox, or Edge is recommended.
- A **Google Cloud project** with the Google Cloud Vision API enabled.
- A **Google Vision API key**, exposed locally as `GOOGLE_VISION_API_KEY`.

Runtime dependencies:

- The frontend is plain HTML, CSS, and JavaScript; there is no frontend build step or local package installation.
- [`heic2any` 0.0.4](https://github.com/alexcorvi/heic2any) is loaded from the unpkg CDN to convert HEIC/HEIF photos in the browser.
- The backend is the Netlify Function at `netlify/functions/scan-fridge.js` and uses the built-in `fetch` available in Node.js 18+.
- Fridge-photo recognition calls the Google Cloud Vision API. No API key is committed to this repository.

## Setup & Execution Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Sunshihan/lovefridge-app.git
cd lovefridge-app
```

### 2. Verify the required runtimes

```bash
git --version
node --version
npm --version
```

Node.js must report version 18 or newer.

### 3. Install the Netlify CLI

Install it globally:

```bash
npm install --global netlify-cli@17
```

Or run it without a global installation:

```bash
npx netlify-cli@17 --version
```

### 4. Configure the backend API key

Create a local `.env` file in the repository root:

```bash
printf 'GOOGLE_VISION_API_KEY=your_google_vision_api_key\n' > .env
```

The `.env` file is ignored by Git. Do not commit or share the API key.

### 5. Launch the frontend and backend together

If Netlify CLI was installed globally:

```bash
netlify dev
```

If using `npx`:

```bash
npx netlify-cli@17 dev
```

Netlify CLI serves the frontend and exposes the scan backend at:

```text
/.netlify/functions/scan-fridge
```

Open the local URL printed by Netlify CLI, normally [http://localhost:8888](http://localhost:8888).

### 6. Frontend-only alternative

To test the interface without photo scanning:

```bash
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). The rest of the app works locally, but fridge-photo scanning requires `netlify dev` because a plain static server cannot run Netlify Functions.

## Project Structure

```text
.
├── index.html
├── styles.css
├── app.js
├── assets/
├── netlify.toml
└── netlify/
    └── functions/
        └── scan-fridge.js
```

## Environment Variables

| Variable | Required | Purpose |
|---|---:|---|
| `GOOGLE_VISION_API_KEY` | Yes, for scanning | Authenticates fridge-photo requests to Google Cloud Vision API. |

## Data Storage and Authentication

LoveFridge uses the authenticated Express API in `backend/`. Passwords are
hashed with bcrypt, successful login returns a short-lived signed JWT, and the
browser keeps that token only for the current tab session. Recipes, inventory,
shopping items, meal plans, setup progress, and preferences are stored in the
Google Cloud MySQL database; the application no longer uses `localStorage` as
its data model.

The API writes the normalized course entities and also keeps a per-user JSON
compatibility record for UI-only state such as recommendation history. See
`backend/README.md` for database initialization and deployment instructions.
