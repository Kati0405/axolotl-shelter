import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = process.env.DB_URI;
if (!uri) {
  throw new Error('DB_URI is not defined in environment variables');
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let dbPromise = null;

async function connectToDatabase(dbName) {
  if (!dbPromise) {
    dbPromise = (async () => {
      await client.connect();

      await client.db('admin').command({ ping: 1 });
      console.log('✅ Successfully connected to MongoDB');

      return client.db(dbName);
    })().catch((err) => {
      console.error('❌ MongoDB connection error:', err);
      dbPromise = null;
      throw err;
    });
  }

  return dbPromise;
}

export async function getCollection(collectionName) {
  const db = await connectToDatabase('axolotlDB');
  return db.collection(collectionName);
}

export async function checkDbConnection() {
  try {
    await connectToDatabase('axolotlDB');
    return true;
  } catch {
    return false;
  }
}
