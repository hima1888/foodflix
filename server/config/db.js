import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/foodflix';
    
    if (uri.includes('localhost')) {
      try {
        const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
        console.log(`MongoDB connected: ${conn.connection.host}`);
        return conn;
      } catch (err) {
        console.log('Local MongoDB not found. Starting in-memory MongoDB server...');
        mongoServer = await MongoMemoryServer.create();
        uri = mongoServer.getUri();
      }
    }
    
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected (Memory DB): ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
