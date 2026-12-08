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

The frontend is configured to use the deployed API. For a local full-stack
test, change the `lovefridge-api-base` meta tag in the root `index.html` to
`http://localhost:8080/api/v1`.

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
- `JWT_SECRET` (at least 32 random bytes for local development)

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

Create a separate JWT signing secret and grant the same App Engine service
account access:

```bash
openssl rand -base64 48 | gcloud secrets create lovefridge-jwt-secret \
  --project=YOUR_PROJECT_ID --data-file=-
gcloud secrets add-iam-policy-binding lovefridge-jwt-secret \
  --project=YOUR_PROJECT_ID \
  --member="serviceAccount:YOUR_PROJECT_ID@appspot.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

## Initialize the database

The migration files are in `sql/` and contain no sample application data.
Run them against MySQL 8 in numeric order. See `sql/README.md` for the exact
commands.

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
├── src/routes/           Authentication, state, resource, and health routes
├── sql/                  MySQL schema and reference-data migrations
└── test/app.test.js      Server smoke tests
```

## API overview

- `POST /api/v1/auth/register` creates a user and initial household.
- `POST /api/v1/auth/login` verifies a bcrypt password and returns an 8-hour JWT.
- `GET /api/v1/auth/me` verifies the current session.
- `GET|PUT /api/v1/state` loads and saves the frontend state. Saves run in a
  transaction and synchronize normalized inventory, recipes, shopping items,
  and meal plans.
- `GET|POST|PATCH|DELETE /api/v1/inventory` exposes inventory operations.
- `GET|POST /api/v1/recipes` exposes normalized recipes and requirements.
- `GET /api/v1/queries/expiring-soon` and
  `GET /api/v1/queries/cookable-recipes` implement course questions.

Protected routes require `Authorization: Bearer <token>`. Household access is
always derived from `HOUSEHOLD_MEMBER`; callers cannot read another household
by changing an ID.
