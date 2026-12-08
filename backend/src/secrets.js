'use strict';

const { SecretManagerServiceClient } = require('@google-cloud/secret-manager');

const cache = new Map();

async function getSecret({ environmentName, secretNameEnvironment }) {
  const localValue = process.env[environmentName];
  if (localValue) return localValue;

  const secretId = process.env[secretNameEnvironment];
  const projectId = process.env.GOOGLE_CLOUD_PROJECT;
  if (!secretId || !projectId) {
    throw new Error(`Set ${environmentName} locally or ${secretNameEnvironment} in Google Cloud.`);
  }

  const cacheKey = `${projectId}/${secretId}`;
  if (!cache.has(cacheKey)) {
    cache.set(cacheKey, (async () => {
      const client = new SecretManagerServiceClient();
      const [version] = await client.accessSecretVersion({
        name: `projects/${projectId}/secrets/${secretId}/versions/latest`,
      });
      return version.payload.data.toString('utf8');
    })().catch((error) => {
      cache.delete(cacheKey);
      throw error;
    }));
  }
  return cache.get(cacheKey);
}

module.exports = { getSecret };
