'use strict';

require('dotenv').config();

const REQUIRED_VARS = [
  { key: 'JWT_SECRET', desc: 'Secret key for signing JWT tokens' },
];

function validateEnv() {
  const missing = REQUIRED_VARS.filter(({ key }) => {
    const val = process.env[key];
    return !val || val.trim() === '';
  });

  if (missing.length > 0) {
    console.warn(
      '⚠️  Missing optional backend configuration. Falling back to safe local defaults where possible.\n' +
      missing.map(({ key, desc }) => `  - ${key}: ${desc}`).join('\n')
    );
  }
}

function loadConfig() {
  validateEnv();

  return {
    port: parseInt(process.env.PORT || '5000', 10),
    nodeEnv: process.env.NODE_ENV || 'development',
    isProduction: process.env.NODE_ENV === 'production',
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
    apiUrl: process.env.API_URL || 'http://localhost:5000/api/v1',
    jwt: {
      secret: process.env.JWT_SECRET || 'ezybus-dev-secret',
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
    firebase: {
      projectId: process.env.FIREBASE_PROJECT_ID || 'mock-project',
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL || '',
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || '',
    },
  };
}

module.exports = loadConfig();
