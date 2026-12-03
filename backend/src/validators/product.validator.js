import { AppError } from '../utils/app-error.js';

function invalid(fields) {
  throw new AppError(400, 'Los datos enviados no son válidos.', fields);
}

export function validateCreateProduct(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    invalid([{ field: 'body', message: 'Debe enviarse un objeto JSON.' }]);
  }

  const details = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';

  if (!name) {
    details.push({ field: 'name', message: 'El nombre es obligatorio.' });
  }
  if (typeof body.price !== 'number' || !Number.isFinite(body.price) || body.price < 0) {
    details.push({ field: 'price', message: 'El precio debe ser un número mayor o igual a 0.' });
  }
  if (!Number.isInteger(body.stock) || body.stock < 0) {
    details.push({ field: 'stock', message: 'El stock debe ser un entero mayor o igual a 0.' });
  }
  if (!Number.isInteger(body.minStock) || body.minStock < 0) {
    details.push({
      field: 'minStock',
      message: 'El stock mínimo debe ser un entero mayor o igual a 0.',
    });
  }

  if (details.length > 0) {
    invalid(details);
  }

  return {
    name,
    price: body.price,
    stock: body.stock,
    minStock: body.minStock,
  };
}

export function validateQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    invalid([{ field: 'quantity', message: 'La cantidad debe ser un entero mayor que 0.' }]);
  }

  return quantity;
}
