import { MongoClient, Db } from 'mongodb';

let db: Db;
let client: MongoClient;

export const connectDatabase = async (): Promise<Db> => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/thebagstore';

  try {
    client = new MongoClient(mongoUri);
    await client.connect();
    db = client.db();
    console.log('✅ Connected to MongoDB');
    return db;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

export const getDatabase = (): Db => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDatabase first.');
  }
  return db;
};

export const disconnectDatabase = async (): Promise<void> => {
  if (client) {
    await client.close();
    console.log('Disconnected from MongoDB');
  }
};
