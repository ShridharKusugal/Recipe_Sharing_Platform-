import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { ENV } from './env.js';

let mongod: MongoMemoryServer | null = null;

export const connectDB = async (): Promise<void> => {
  try {
    // If MONGODB_URI is provided in environment and not default fallback, or if local mongo works:
    const uri = process.env.MONGODB_URI || ENV.MONGODB_URI;
    
    // Attempt connecting with a short timeout first if pointing to localhost
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 2000,
      });
      console.log(`[Database] Connected successfully to MongoDB at: ${uri}`);
      return;
    } catch (primaryErr) {
      console.warn(`[Database] Could not connect to primary MongoDB at ${uri}. Falling back to in-memory MongoDB...`);
    }

    // Fallback: Start embedded in-memory MongoDB
    mongod = await MongoMemoryServer.create();
    const memoryUri = mongod.getUri();
    await mongoose.connect(memoryUri);
    console.log(`[Database] Connected to In-Memory MongoDB at: ${memoryUri}`);
  } catch (error) {
    console.error('[Database] MongoDB connection error:', error);
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    if (mongod) {
      await mongod.stop();
    }
  } catch (error) {
    console.error('[Database] Disconnect error:', error);
  }
};
