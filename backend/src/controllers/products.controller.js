import mongoose from 'mongoose';
import { AppError } from '../utils/app-error.js';
import {
  validateCreateProduct,
  validateQuantity,
} from '../validators/product.validator.js';
import {
  createProduct,
  listLowStockProducts,
  listProducts,
  restockProduct,
  sellProduct,
} from '../services/product.service.js';

function validateProductId(id) {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw new AppError(400, 'El identificador del producto no es válido.');
  }
}

export async function createProductController(req, res) {
  const input = validateCreateProduct(req.body);
  const product = await createProduct(input);
  res.status(201).json(product);
}

export async function listProductsController(_req, res) {
  const products = await listProducts();
  res.status(200).json(products);
}

export async function listLowStockProductsController(_req, res) {
  const products = await listLowStockProducts();
  res.status(200).json(products);
}

export async function sellProductController(req, res) {
  validateProductId(req.params.id);
  const quantity = validateQuantity(req.body?.quantity);
  const product = await sellProduct(req.params.id, quantity);
  res.status(200).json(product);
}

export async function restockProductController(req, res) {
  validateProductId(req.params.id);
  const quantity = validateQuantity(req.body?.quantity);
  const product = await restockProduct(req.params.id, quantity);
  res.status(200).json(product);
}
