
import mongoose from 'mongoose';
import { env } from './env';

let connectionPromise: Promise<typeof mongoose> | null = null;

export async function connectDatabase(): Promise<void> {
  mongoose.set('strictQuery', true);

  // Reuse an existing connection.
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // Reuse an in-progress connection.
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(env.MONGODB_URI)
      .then((connection) => {
        console.info(`MongoDB connected: ${connection.connection.name}`);
        return connection;
      });
  }

  try {
    await connectionPromise;
  } finally {
    connectionPromise = null;
  }
}
