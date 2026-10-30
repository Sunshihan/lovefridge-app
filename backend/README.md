# LoveFridge backend

Node.js and Express REST API configured for the Google App Engine standard
environment. Spring is not used because this backend is JavaScript; Spring is a
Java framework.

## Run locally

Requirements: Node.js 24 and npm.

```bash
cd backend
npm install
npm run dev
```

Then visit:

- `http://localhost:8080/`
- `http://localhost:8080/api/health`
- `http://localhost:8080/api/health/database` (after MySQL is configured)
- `http://localhost:8080/api/v1`

Run the automated checks with `npm test`.

## Configure the frontend origin

Before deployment, replace the placeholder value of `CORS_ORIGIN` in
`app.yaml` with the exact HTTPS origin that hosts the LoveFridge frontend. To
allow more than one frontend, use a comma-separated list without paths.

## Connect to MySQL on the Compute Engine VM

The server uses a small `mysql2` connection pool. App Engine reaches the
`lovefridge-db` VM at its private IP through the `lovefridge-vpc` Serverless
VPC Access connector. Copy `.env.example` to `.env` for local reference, but export
the values in your shell or use your IDE's environment configuration because
Node does not load `.env` automatically.

Required values are:

- `DB_HOST` and `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`

For local development, authenticate Application Default Credentials:

```bash
gcloud auth application-default login
```

In Google Cloud, store the password in Secret Manager and grant the App Engine
service account access to that one secret:

```bash
gcloud secrets add-iam-policy-binding lovefridge-vm-db-password \
  --project=YOUR_PROJECT_ID \
  --member="serviceAccount:YOUR_PROJECT_ID@appspot.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

Locally, use `DB_PASSWORD`. In App Engine, `app.yaml` uses
`DB_PASSWORD_SECRET=lovefridge-vm-db-password`, and the service loads the latest
version from Google Secret Manager. Never commit `.env` or a real password.

## Deploy to App Engine

1. Install the Google Cloud CLI and sign in:

   ```bash
   gcloud auth login
   ```

2. Select the Google Cloud project:

   ```bash
   gcloud config set project YOUR_PROJECT_ID
   ```

3. Create the App Engine application once. The region cannot be changed later:

   ```bash
   gcloud app create --region=us-west1
   ```

4. From this `backend` directory, deploy:

   ```bash
   gcloud app deploy app.yaml
   ```

5. Open the deployed service:

   ```bash
   gcloud app browse
   ```

The server listens on the `PORT` value supplied by App Engine and binds to
`0.0.0.0`, as required by the runtime.

After deployment, use `/api/health/database` to verify the VM MySQL
connection.

## Project structure

```text
backend/
├── app.yaml              App Engine runtime and scaling configuration
├── server.js             HTTP process entry point
├── src/app.js            Express middleware and route registration
├── src/routes/           Version and health routes
└── test/app.test.js      Server smoke tests
```

## Next database step

Add repository and service layers, then implement the resource routes listed by
`GET /api/v1`. For the course schema, the household membership routes should
enforce that only a member with the `household_admin` role can add or remove
members from that household.
