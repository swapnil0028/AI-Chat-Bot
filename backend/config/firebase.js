const admin = require("firebase-admin");

let db;

try {
  // attempt to initialize with service account from env
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY
        ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
        : undefined,
    }),
  });

  db = admin.firestore();
} catch (err) {
  // If credentials are invalid or missing, fall back to a harmless mock DB
  console.warn("Firebase initialization failed — using mock DB:", err.message);

  const mockCollections = new Map();

  db = {
    collection: (name) => {
      if (!mockCollections.has(name)) {
        mockCollections.set(name, []);
      }
      return {
        add: async (doc) => {
          mockCollections.get(name).push({ id: Date.now().toString(), ...doc });
          console.log(`Mock DB saved to collection '${name}':`, doc);
          return { id: Date.now().toString() };
        },
      };
    },
  };
}

module.exports = db;
