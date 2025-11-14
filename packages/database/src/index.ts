// Database connection and utilities for GHOOSE platform

import mongoose from 'mongoose';
import { getConfig } from '@ghoose/config';

export * from './models';

// Database Connection
let isConnected = false;

export async function connectDatabase(): Promise<typeof mongoose> {
  if (isConnected) {
    console.log('Using existing database connection');
    return mongoose;
  }

  const config = getConfig();

  try {
    const db = await mongoose.connect(config.database.uri, {
      dbName: config.database.name,
    });

    isConnected = true;
    console.log('MongoDB connected successfully');

    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  if (!isConnected) {
    return;
  }

  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log('MongoDB disconnected successfully');
  } catch (error) {
    console.error('MongoDB disconnection error:', error);
    throw error;
  }
}

export function getConnectionStatus(): boolean {
  return isConnected;
}

// Database Health Check
export async function checkDatabaseHealth(): Promise<{ healthy: boolean; message: string }> {
  try {
    if (!isConnected) {
      return { healthy: false, message: 'Database not connected' };
    }

    await mongoose.connection.db?.admin().ping();
    return { healthy: true, message: 'Database connection healthy' };
  } catch (error) {
    return {
      healthy: false,
      message: `Database health check failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
    };
  }
}

// Utility function to handle MongoDB transactions
export async function runTransaction<T>(
  operations: (session: mongoose.ClientSession) => Promise<T>
): Promise<T> {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const result = await operations(session);
    await session.commitTransaction();
    return result;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    await session.endSession();
  }
}

// Index creation helper
export async function createIndexes(): Promise<void> {
  try {
    console.log('Creating database indexes...');

    // Import models to ensure indexes are created
    const models = await import('./models');

    // Create indexes for all models
    const promises = Object.values(models).map(async (model: any) => {
      if (model?.createIndexes) {
        await model.createIndexes();
      }
    });

    await Promise.all(promises);
    console.log('Database indexes created successfully');
  } catch (error) {
    console.error('Error creating indexes:', error);
    throw error;
  }
}

// Seed data helper
export async function seedDatabase(): Promise<void> {
  try {
    console.log('Seeding database...');

    // Import seed functions
    const { seedUsers, seedServices, seedCategories } = await import('./seeds');

    await seedCategories();
    await seedUsers();
    await seedServices();

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Clear database helper (for testing/development)
export async function clearDatabase(): Promise<void> {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Cannot clear database in production environment');
  }

  try {
    console.log('Clearing database...');
    await mongoose.connection.db?.dropDatabase();
    console.log('Database cleared successfully');
  } catch (error) {
    console.error('Error clearing database:', error);
    throw error;
  }
}
