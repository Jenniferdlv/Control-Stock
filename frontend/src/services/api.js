export class ApiError extends Error {
  constructor(message, status = 0, details = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

function getApiBaseUrl() {
  const baseUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');

  if (!baseUrl) {
    throw new ApiError(
      'Falta configurar VITE_API_URL. Revisá el archivo frontend/.env.',
    );
  }

  return baseUrl;
}

async function request(path, options = {}) {
  const headers = new Headers(options.headers);
  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  const url = `${getApiBaseUrl()}${path}`;
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError('No se pudo conectar con la API. Revisá tu conexión e intentá nuevamente.');
  }

  if (response.status === 204) {
    return null;
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError('La API devolvió una respuesta que no se pudo leer.', response.status);
  }

  if (!response.ok) {
    const error = payload?.error;
    throw new ApiError(
      error?.message || 'Ocurrió un error al comunicarse con la API.',
      response.status,
      Array.isArray(error?.details) ? error.details : [],
    );
  }

  return payload;
}

export function getHealth() {
  return request('/health');
}

export function getProducts() {
  return request('/products');
}

export function getLowStockProducts() {
  return request('/products/low-stock');
}

export function createProduct(product) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(product),
  });
}

export function sellProduct(id, quantity) {
  return request(`/products/${encodeURIComponent(id)}/sell`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
}

export function restockProduct(id, quantity) {
  return request(`/products/${encodeURIComponent(id)}/restock`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
}
