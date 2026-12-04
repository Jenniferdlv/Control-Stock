# Control de Stock

Aplicación web para administrar productos y consultar el estado del inventario. Está construida con el stack MERN: MongoDB, Express, React con Vite y Node.js. El backend expone una API REST y el frontend la consume para mantener la información de stock actualizada.

## Funcionalidades

- Alta de productos con nombre, precio, stock inicial y stock mínimo.
- Registro de ventas, con validación para evitar stock negativo.
- Reposición de unidades.
- Consulta del inventario completo y filtro de productos por debajo del mínimo, con indicador visual y déficit.
- Consulta del estado de la API y su conexión con la base de datos.

## Estructura del proyecto

```text
Control-Stock/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuración y conexión con MongoDB
│   │   ├── controllers/    # Controladores HTTP
│   │   ├── middleware/     # Manejo de errores y operaciones asíncronas
│   │   ├── models/         # Modelos de Mongoose
│   │   ├── routes/         # Rutas de la API
│   │   ├── services/       # Lógica de negocio y acceso a datos
│   │   ├── utils/          # Utilidades y errores de aplicación
│   │   └── validators/     # Validación de datos de entrada
│   ├── tests/              # Pruebas de integración con Vitest
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes de interfaz y sus pruebas
│   │   ├── hooks/          # Hooks de salud e inventario
│   │   ├── pages/          # Pantallas y sus pruebas
│   │   ├── services/       # Cliente de la API
│   │   └── styles.css      # Estilos de la aplicación
│   ├── .env.example
│   └── package.json
└── docs/
    ├── api.md              # Contrato de la API
    ├── user-stories.md     # Historias y criterios de aceptación
    ├── prompts.md
    ├── reflexion.md
    └── capturas/           # Capturas del proyecto
```

## Requisitos previos

- Node.js y npm instalados.
- MongoDB disponible localmente o en una instancia accesible.
- Una terminal con acceso a `npm`.

## Instalación y configuración

Los comandos siguientes usan PowerShell. Ejecutá los comandos de cada aplicación desde su propia carpeta.

### 1. Instalar dependencias

```powershell
Set-Location backend
npm install

Set-Location ..\frontend
npm install
```

### 2. Configurar el backend

Desde la raíz del proyecto:

```powershell
Copy-Item backend\.env.example backend\.env
```

Editá `backend/.env` según tu entorno:

- `PORT`: puerto de la API; el valor de ejemplo es `3000`.
- `MONGODB_URI`: URI de conexión a tu instancia de MongoDB. El archivo de ejemplo incluye una URI local de desarrollo; reemplazala si tu configuración es distinta. No publiques credenciales.
- `CORS_ORIGIN`: origen permitido para el frontend; el ejemplo usa `http://localhost:5173`.

### 3. Configurar el frontend

Desde la raíz del proyecto:

```powershell
Copy-Item frontend\.env.example frontend\.env
```

`VITE_API_URL` indica la URL base de la API. El valor de ejemplo apunta a `http://localhost:3000/api`; actualizalo si el backend se ejecuta en otra dirección.

Los archivos `.env` son configuración local y no deben incluirse en el repositorio.

## Ejecución en desarrollo

Iniciá cada aplicación en una terminal independiente.

**Terminal 1 — backend (puerto 3000):**

```powershell
Set-Location backend
npm run dev
```

**Terminal 2 — frontend (puerto 5173):**

```powershell
Set-Location frontend
npm run dev
```

Abrí en el navegador la dirección que indique Vite, normalmente `http://localhost:5173`. La API queda disponible normalmente en `http://localhost:3000/api`.

## Pruebas

Las suites se ejecutan con Vitest por separado en cada aplicación:

```powershell
Set-Location backend
npm test
```

```powershell
Set-Location frontend
npm test
```

## Documentación de la API

El contrato de endpoints, respuestas y errores está documentado en [`docs/api.md`](docs/api.md).


## Despliegue

* **Frontend (Vercel):** https://control-stock-gilt.vercel.app
* **Backend / API (Render):** https://control-stock-api-tdbw.onrender.com