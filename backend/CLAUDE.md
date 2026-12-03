# Backend — Stock Control API (Express + Mongoose)

## Capas (`src/`)
- `routes/`: solo define rutas y las conecta con controllers. Sin lógica de negocio.
- `controllers/`: lee `req`, llama al `service` y arma la respuesta HTTP.
- `services/`: lógica de negocio y acceso a datos. No conoce `req` ni `res`.
- `models/`: esquemas de Mongoose.
- `config/`: configuración (conexión a la base de datos).
- Las rutas cuelgan de `/api` (ej. `/api/health`, `/api/products`).

## Validación y reglas de negocio
- Validar y normalizar (`trim`, tipos numéricos) los datos de entrada antes de llegar al `service`.
- Nunca confiar en lo que valida el frontend.
- `name`: obligatorio, string no vacío tras `trim()`.
- `price`: número `>= 0`.
- `stock` y `minStock`: enteros `>= 0`.
- Venta de `N` unidades: `N` entero `> 0`; si `N > product.stock`, rechazar informando el stock disponible; si `N === product.stock`, queda en `0`.
- Reposición de `N` unidades: `N` entero `> 0`; suma `N` al `stock`.
- Listado por debajo del mínimo: devuelve productos con `stock < minStock` ordenados por urgencia.

## Respuestas
- Éxito: JSON con el recurso o la lista (`{ ... }` / `[ ... ]`).
- Error: siempre `{ "error": { "message": "...", "details": [...] } }` (`details` opcional).
- No exponer stack traces ni mensajes internos en errores `500`.

## Códigos HTTP
- `200` OK, `201` creado, `204` eliminado sin contenido.
- `400` datos inválidos o regla de cantidad inválida, `404` recurso inexistente, `409` conflicto (ej. stock insuficiente), `500` error inesperado.

## Otros
- ESM (`import`/`export`), `async/await`, sin `console.log` de datos sensibles.
- Variables en `.env` (ver `.env.example`): `PORT`, `MONGODB_URI`, `CORS_ORIGIN`.
- El servidor debe levantar aunque MongoDB no esté disponible; `/api/health` informa `db: "connected" | "disconnected"`.
- Comando de desarrollo: `npm run dev`.