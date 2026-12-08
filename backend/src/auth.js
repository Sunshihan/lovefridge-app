'use strict';

const jwt = require('jsonwebtoken');
const { getSecret } = require('./secrets');

async function jwtSecret() {
  return getSecret({
    environmentName: 'JWT_SECRET',
    secretNameEnvironment: 'JWT_SECRET_NAME',
  });
}

async function createToken(user) {
  return jwt.sign(
    { sub: String(user.user_id), email: user.email, name: user.name },
    await jwtSecret(),
    { algorithm: 'HS256', expiresIn: process.env.JWT_EXPIRES_IN || '8h' },
  );
}

async function requireAuth(request, response, next) {
  const authorization = request.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    response.status(401).json({ error: 'Authentication required' });
    return;
  }

  try {
    const payload = jwt.verify(match[1], await jwtSecret(), { algorithms: ['HS256'] });
    request.user = {
      userId: Number.parseInt(payload.sub, 10),
      email: payload.email,
      name: payload.name,
    };
    next();
  } catch (_error) {
    response.status(401).json({ error: 'Invalid or expired authentication token' });
  }
}

module.exports = { createToken, requireAuth };
