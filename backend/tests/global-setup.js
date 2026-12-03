import { MongoMemoryServer } from 'mongodb-memory-server';

export default async function setup({ provide }) {
  const mongoServer = await MongoMemoryServer.create({
    instance: {
      launchTimeout: 60000,
    },
  });

  provide('mongoUri', mongoServer.getUri());

  return async () => {
    await mongoServer.stop();
  };
}
