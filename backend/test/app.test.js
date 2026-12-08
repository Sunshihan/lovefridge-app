'use strict';

const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');

process.env.JWT_SECRET = 'test-only-secret-that-is-long-enough-for-hs256';

const app = require('../src/app');

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('GET /api/health reports an available service', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
});

test('GET /api/v1 exposes the API catalog', async () => {
  const response = await fetch(`${baseUrl}/api/v1`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.version, 'v1');
  assert.ok(body.resources.includes('households'));
});

test('unknown routes return JSON with status 404', async () => {
  const response = await fetch(`${baseUrl}/missing`);
  const body = await response.json();

  assert.equal(response.status, 404);
  assert.equal(body.error, 'Not Found');
});

test('protected state endpoint requires authentication', async () => {
  const response = await fetch(`${baseUrl}/api/v1/state`);
  const body = await response.json();

  assert.equal(response.status, 401);
  assert.equal(body.error, 'Authentication required');
});

test('registration validates account details before database access', async () => {
  const response = await fetch(`${baseUrl}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'not-an-email', name: 'A', password: 'short' }),
  });
  const body = await response.json();

  assert.equal(response.status, 400);
  assert.match(body.error, /valid email/i);
});
