import { beforeEach, describe, expect, it } from 'vitest';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../../src/app.js';
import Product from '../../src/models/product.model.js';

const validProduct = {
  name: 'Remera',
  price: 10.5,
  stock: 4,
  minStock: 2,
};

async function createProduct(overrides = {}) {
  return Product.create({ ...validProduct, ...overrides });
}

describe('STOCK-01 - Crear productos', () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('crea y persiste un producto válido con el nombre normalizado', async () => {
    const response = await request(app)
      .post('/api/products')
      .send({ ...validProduct, name: '  Remera  ' });

    expect(response.status).toBe(201);
    expect(response.body.name).toBe('Remera');
    expect(await Product.countDocuments()).toBe(1);

    const listResponse = await request(app).get('/api/products');
    expect(listResponse.body[0].name).toBe('Remera');
  });

  it.each([
    ['ausente', undefined],
    ['vacío', ''],
    ['solo espacios', '   '],
    ['null', null],
    ['tipo incorrecto', 5],
  ])('rechaza el nombre %s sin persistir', async (_label, name) => {
    const body = { ...validProduct };
    if (name === undefined) {
      delete body.name;
    } else {
      body.name = name;
    }

    const response = await request(app).post('/api/products').send(body);

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
    expect(await Product.countDocuments()).toBe(0);
  });

  it.each([
    ['negativo', -1],
    ['texto', 'x'],
    ['null', null],
    ['ausente', undefined],
  ])('rechaza el precio %s sin persistir', async (_label, price) => {
    const body = { ...validProduct };
    if (price === undefined) {
      delete body.price;
    } else {
      body.price = price;
    }

    const response = await request(app).post('/api/products').send(body);

    expect(response.status).toBe(400);
    expect(await Product.countDocuments()).toBe(0);
  });

  it.each([
    ['negativo', -1],
    ['decimal', 1.5],
    ['texto numérico', '2'],
    ['null', null],
    ['ausente', undefined],
  ])('rechaza el stock %s sin persistir', async (_label, stock) => {
    const body = { ...validProduct };
    if (stock === undefined) {
      delete body.stock;
    } else {
      body.stock = stock;
    }

    const response = await request(app).post('/api/products').send(body);

    expect(response.status).toBe(400);
    expect(await Product.countDocuments()).toBe(0);
  });

  it.each([
    ['negativo', -1],
    ['decimal', 1.5],
    ['texto numérico', '2'],
    ['null', null],
    ['ausente', undefined],
  ])('rechaza el stock mínimo %s sin persistir', async (_label, minStock) => {
    const body = { ...validProduct };
    if (minStock === undefined) {
      delete body.minStock;
    } else {
      body.minStock = minStock;
    }

    const response = await request(app).post('/api/products').send(body);

    expect(response.status).toBe(400);
    expect(await Product.countDocuments()).toBe(0);
  });
});

describe('STOCK-02 - Listar productos', () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('devuelve los productos registrados y sus campos principales', async () => {
    await createProduct();
    await createProduct({ name: 'Pantalón', price: 20, stock: 7, minStock: 3 });

    const response = await request(app).get('/api/products');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0]).toMatchObject({
      name: expect.any(String),
      price: expect.any(Number),
      stock: expect.any(Number),
      minStock: expect.any(Number),
    });
  });

  it('devuelve un arreglo vacío cuando no hay productos', async () => {
    const response = await request(app).get('/api/products');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});

describe('STOCK-03 - Registrar ventas', () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('descuenta la venta parcial y persiste el stock actualizado', async () => {
    const product = await createProduct({ stock: 8 });

    const response = await request(app)
      .patch(`/api/products/${product.id}/sell`)
      .send({ quantity: 3 });

    expect(response.status).toBe(200);
    expect(response.body.stock).toBe(5);
    expect((await Product.findById(product.id)).stock).toBe(5);
  });

  it('permite vender todo el stock y dejarlo en cero', async () => {
    const product = await createProduct({ stock: 3 });

    const response = await request(app)
      .patch(`/api/products/${product.id}/sell`)
      .send({ quantity: 3 });

    expect(response.status).toBe(200);
    expect(response.body.stock).toBe(0);
    expect((await Product.findById(product.id)).stock).toBe(0);
  });

  it('rechaza vender más de lo disponible e informa el stock actual', async () => {
    const product = await createProduct({ stock: 4 });

    const response = await request(app)
      .patch(`/api/products/${product.id}/sell`)
      .send({ quantity: 5 });

    expect(response.status).toBe(409);
    expect(response.body.error.details).toContainEqual({ availableStock: 4 });
    expect((await Product.findById(product.id)).stock).toBe(4);
  });

  it('rechaza vender si no hay stock e informa availableStock igual a cero', async () => {
    const product = await createProduct({ stock: 0 });

    const response = await request(app)
      .patch(`/api/products/${product.id}/sell`)
      .send({ quantity: 1 });

    expect(response.status).toBe(409);
    expect(response.body.error.details).toContainEqual({ availableStock: 0 });
    expect((await Product.findById(product.id)).stock).toBe(0);
  });

  it.each([
    ['cero', 0],
    ['negativa', -1],
    ['decimal', 1.5],
    ['texto numérico', '2'],
    ['null', null],
    ['ausente', undefined],
  ])('rechaza una cantidad de venta %s sin cambiar el stock', async (_label, quantity) => {
    const product = await createProduct({ stock: 4 });
    const body = {};
    if (quantity !== undefined) {
      body.quantity = quantity;
    }

    const response = await request(app)
      .patch(`/api/products/${product.id}/sell`)
      .send(body);

    expect(response.status).toBe(400);
    expect((await Product.findById(product.id)).stock).toBe(4);
  });

  it('rechaza un identificador de venta con formato inválido', async () => {
    const response = await request(app)
      .patch('/api/products/no-es-un-objectid/sell')
      .send({ quantity: 1 });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  it('devuelve 404 para un producto de venta inexistente', async () => {
    const response = await request(app)
      .patch(`/api/products/${new mongoose.Types.ObjectId()}/sell`)
      .send({ quantity: 1 });

    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
  });
});

describe('STOCK-04 - Reponer productos', () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('suma y persiste la cantidad repuesta', async () => {
    const product = await createProduct({ stock: 2 });

    const response = await request(app)
      .patch(`/api/products/${product.id}/restock`)
      .send({ quantity: 3 });

    expect(response.status).toBe(200);
    expect(response.body.stock).toBe(5);
    expect((await Product.findById(product.id)).stock).toBe(5);
  });

  it.each([
    ['cero', 0],
    ['negativa', -1],
    ['decimal', 1.5],
    ['texto numérico', '2'],
    ['null', null],
    ['ausente', undefined],
  ])('rechaza una cantidad de reposición %s sin cambiar el stock', async (_label, quantity) => {
    const product = await createProduct({ stock: 2 });
    const body = {};
    if (quantity !== undefined) {
      body.quantity = quantity;
    }

    const response = await request(app)
      .patch(`/api/products/${product.id}/restock`)
      .send(body);

    expect(response.status).toBe(400);
    expect((await Product.findById(product.id)).stock).toBe(2);
  });

  it('rechaza un identificador de reposición con formato inválido', async () => {
    const response = await request(app)
      .patch('/api/products/no-es-un-objectid/restock')
      .send({ quantity: 1 });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  it('devuelve 404 para un producto de reposición inexistente', async () => {
    const response = await request(app)
      .patch(`/api/products/${new mongoose.Types.ObjectId()}/restock`)
      .send({ quantity: 1 });

    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
  });
});

describe('STOCK-05 - Listar productos bajo el mínimo', () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  it('filtra, calcula el déficit y ordena por urgencia descendente', async () => {
    await createProduct({ name: 'Faltante mayor', stock: 1, minStock: 6 });
    await createProduct({ name: 'Faltante menor', stock: 2, minStock: 4 });
    await createProduct({ name: 'En el mínimo', stock: 3, minStock: 3 });
    await createProduct({ name: 'Sobre el mínimo', stock: 5, minStock: 3 });

    const response = await request(app).get('/api/products/low-stock');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body.map(({ name, deficit }) => ({ name, deficit }))).toEqual([
      { name: 'Faltante mayor', deficit: 5 },
      { name: 'Faltante menor', deficit: 2 },
    ]);
  });

  it('devuelve un arreglo vacío cuando ningún producto está bajo el mínimo', async () => {
    await createProduct({ stock: 3, minStock: 3 });
    await createProduct({ stock: 5, minStock: 3 });

    const response = await request(app).get('/api/products/low-stock');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});
