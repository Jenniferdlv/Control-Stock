# Frontend — Stock Control App (React + Vite)

## Componentes
- Solo componentes funcionales con hooks. Sin clases.
- Un componente por archivo, nombre en PascalCase (ej. `ProductItem.jsx`), exportado por defecto.
- Componentes chicos y con una sola responsabilidad.

## Carpetas (`src/`)
- `components/`: componentes reutilizables.
- `pages/`: pantallas completas.
- `hooks/`: hooks propios (`useXxx`).
- `services/`: llamadas al backend.

## Llamadas al backend
- Todas pasan por `src/services/api.js`. Los componentes no usan `fetch` ni `axios` directamente.
- La URL base sale de `import.meta.env.VITE_API_URL`; nunca hardcodeada.
- Manejar siempre los estados de carga, vacío y error, y mostrar mensajes legibles.

## Otros
- Variables de entorno: solo las que empiezan con `VITE_` (ver `.env.example`). Nada secreto: el frontend es público.
- Validar entradas en el formulario con las mismas reglas del dominio (cantidades positivas, campos obligatorios) sin reemplazar la validación del backend.
- Comando de desarrollo: `npm run dev`.