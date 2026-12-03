import { afterAll, beforeAll } from 'vitest';
import mongoose from 'mongoose';
import { inject } from 'vitest';

beforeAll(async () => {
  process.env.MONGODB_URI = inject('mongoUri');
  await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
  await mongoose.disconnect();
});
