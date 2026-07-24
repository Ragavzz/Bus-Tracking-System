const admin = require('firebase-admin');
const config = require('./env');

function createMockRef(id) {
  return {
    id,
    async get() {
      return { exists: true, data: () => ({ id, mock: true }) };
    },
    async set(val) { return val; },
    async update(val) { return val; },
    async delete() { return true; },
  };
}

function createMockDb() {
  console.warn('⚠️  Firebase credentials not found. Using in-memory mock database for local development.');
  return {
    collection: () => ({
      doc: (docId = `mock-id-${Date.now()}`) => createMockRef(docId),
      async get() {
        return { empty: false, docs: [] };
      },
      where() { return this; },
      limit() { return this; },
      async add(val) { return createMockRef(`mock-id-${Date.now()}`); },
    }),
  };
}

let db;
const hasFirebaseEnv = Boolean(config.firebase.projectId && config.firebase.clientEmail && config.firebase.privateKey);

if (hasFirebaseEnv) {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: config.firebase.projectId,
        clientEmail: config.firebase.clientEmail,
        privateKey: config.firebase.privateKey,
      }),
    });
  }
  db = admin.firestore();
} else {
  db = createMockDb();
}

module.exports = db;
