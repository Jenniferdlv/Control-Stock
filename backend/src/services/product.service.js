import Product from '../models/product.model.js';
import { AppError } from '../utils/app-error.js';

export function createProduct(input) {
  return Product.create(input);
}

export function listProducts() {
  return Product.find().sort({ name: 1 });
}

export function listLowStockProducts() {
  return Product.aggregate([
    { $match: { $expr: { $lt: ['$stock', '$minStock'] } } },
    { $addFields: { deficit: { $subtract: ['$minStock', '$stock'] } } },
    { $sort: { deficit: -1, stock: 1, name: 1 } },
  ]);
}

export async function sellProduct(id, quantity) {
  const product = await Product.findOneAndUpdate(
    { _id: id, stock: { $gte: quantity } },
    { $inc: { stock: -quantity } },
    { new: true, runValidators: true },
  );

  if (product) {
    return product;
  }

  const existingProduct = await Product.findById(id);
  if (!existingProduct) {
    throw new AppError(404, 'El producto no existe.');
  }

  throw new AppError(409, 'Stock insuficiente para realizar la venta.', [
    { availableStock: existingProduct.stock },
  ]);
}

export async function restockProduct(id, quantity) {
  const product = await Product.findByIdAndUpdate(
    id,
    { $inc: { stock: quantity } },
    { new: true, runValidators: true },
  );

  if (!product) {
    throw new AppError(404, 'El producto no existe.');
  }

  return product;
}
