# API del backend

Base local: `http://localhost:3000/api` (puerto configurable con `PORT`).

## Salud

### `GET /health`

Devuelve `200` incluso si MongoDB está desconectado.

```json
{ "ok": true, "db": "connected" }
```

`db` puede ser `connected` o `disconnected`.

## Productos

### `POST /products`

Crea un producto. Todos los campos son obligatorios; `name` se recorta con `trim`.

```json
{ "name": "Remera", "price": 10.5, "stock": 4, "minStock": 2 }
```

Responde `201` con el producto. Los datos inválidos responden `400`.

### `GET /products`

Responde `200` con un arreglo de productos, que puede estar vacío.

### `GET /products/low-stock`

Responde `200` con productos cuyo `stock` es menor que `minStock`. Cada producto incluye `deficit` (`minStock - stock`); el orden es por déficit descendente y, en empate, por stock ascendente.

### `PATCH /products/:id/sell`

Descuenta la cantidad indicada, que debe ser un entero mayor que cero.

```json
{ "quantity": 2 }
```

Responde `200` con el producto actualizado. Una venta exacta puede dejar el stock en cero. Si la cantidad supera el stock disponible, responde `409` con el stock disponible en `error.details`; el stock cero produce `availableStock: 0`.

### `PATCH /products/:id/restock`

Suma la cantidad indicada, que debe ser un entero mayor que cero. Usa el mismo cuerpo que la operación de venta y responde `200` con el producto actualizado.

## Errores

Los errores usan el formato:

```json
{ "error": { "message": "Descripción del error", "details": [] } }
```

Un identificador con formato inválido responde `400`, un producto inexistente `404`, y los errores de validación `400`.