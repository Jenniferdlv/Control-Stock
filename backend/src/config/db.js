import mongoose from 'mongoose';

export function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    return Promise.reject(new Error('MONGODB_URI is not configured.'));
  }

  return mongoose.connect(uri);
}
