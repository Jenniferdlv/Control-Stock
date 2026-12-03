import { afterEach, describe, expect, it } from 'vitest';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../../src/app.js';

describe('STOCK-06 - Estado de salud', () => {
  afterEach(async () => {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI);
    }
  });

  it('responde con la base de datos conectada', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true, db: 'connected' });
  });

  it('responde aunque la base de datos esté desconectada', async () => {
    await mongoose.disconnect();

    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true, db: 'disconnected' });
  });
});
