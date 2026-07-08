import mongoose from 'mongoose';

let isConnected = false;

const tryConnect = async (uri) => {
  return mongoose.connect(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
};

const connectDB = async () => {
  if (isConnected) return;

  let uri = process.env.MONGODB_URI;

  try {
    const conn = await tryConnect(uri);
    isConnected = true;
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL !== '1') {
      throw error;
    }
    if (process.env.NODE_ENV === 'production') {
      console.log('Production mode without MongoDB - using in-memory fallback');
      try {
        process.env.MONGOMS_SYSTEM_BINDIR = '/tmp';
        process.env.MONGOMS_CACHE_DIR = '/tmp';
        process.env.MONGOMS_DOWNLOAD_DIR = '/tmp';
        const { MongoMemoryServer } = await import('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create({
          instance: { dbPath: '/tmp', storageEngine: 'ephemeralForTest' }
        });
        const conn = await tryConnect(mongod.getUri());
        isConnected = true;
        console.log(`MongoDB connected (in-memory): ${conn.connection.host}`);
        return conn;
      } catch (memError) {
        console.error('In-memory fallback also failed:', memError.message);
        console.log('Running without database - some features will be unavailable');
      }
    } else {
      console.log('Running without database - some features will be unavailable');
    }
  }
};

mongoose.connection.on('disconnected', () => {
  isConnected = false;
});

export default connectDB;



