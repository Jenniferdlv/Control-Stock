## Prompt 1 — Planificación y desarrollo del Backend

### Objetivo
Planificar y construir el backend completo de la app **Control de Stock**  a partir de las historias `STOCK-01` a `STOCK-06` en `docs/user-stories.md`, con arquitectura en capas y tests de integración desde el inicio.

### Contexto
- Monorepo con carpetas `backend/` y `frontend/` (actualmente `backend/` solo contiene `backend/CLAUDE.md`).
- Stack: Node.js + Express + MongoDB (Mongoose). JavaScript ESM (`import`/`export`), sin TypeScript. Vitest + Supertest para tests.
- Leé `CLAUDE.md`, `backend/CLAUDE.md` y `docs/user-stories.md` para respetar todas las reglas y criterios de aceptación.

### Diseño de la API
- Modelo `Product`: `name` (string, obligatorio, trim, no vacío), `price` (número `>= 0`), `stock` (entero `>= 0`), `minStock` (entero `>= 0`), `timestamps`.
- `GET /api/health` → `200`, `{ ok: true, db: "connected" | "disconnected" }` (el servidor levanta aunque MongoDB esté desconectado).
- `POST /api/products` → `201` | `400` (crear producto).
- `GET /api/products` → `200` (listar todos los productos).
- `GET /api/products/low-stock` → `200` (listar productos con `stock < minStock` ordenados por urgencia).
- `PATCH /api/products/:id/sell` → `200` | `400` | `404` | `409` (vender `N` unidades; `N` entero `> 0`; venta exacta deja `stock` en `0`; si `N > stock` devuelve `409` informando el stock disponible).
- `PATCH /api/products/:id/restock` → `200` | `400` | `404` (reponer `N` unidades; `N` entero `> 0`).
- Respuestas de error unificadas: `{ "error": { "message": "...", "details": [...] } }`. ID con formato inválido → `400`.

### Restricciones
- **Plan antes de código:** Primero presentame el plan completo (estructura de carpetas, dependencias a instalar, detalle de endpoints y casos de prueba) y esperá mi aprobación explícita.
- No instales librerías (`npm install`) sin pedirme permiso antes.
- No agregues funcionalidades fuera de `STOCK-01` a `STOCK-06`.
- Ningún secreto ni URI real en el código; crear `backend/.env.example` y asegurar `.env` en `.gitignore`.
- Si un test falla, no modifiques el test para que pase: corregí el código.

### Forma de trabajo
1. Mostrame el plan detallado y esperá mi aprobación.
2. Una vez aprobado, creá la base de `backend/` (`package.json`, `src/app.js`, `src/server.js`, `src/config/db.js`, `.env.example`, `.gitignore`) y avanzá historia por historia (`STOCK-06`, `STOCK-01`, `STOCK-02`, `STOCK-03`, `STOCK-04`, `STOCK-05`) escribiendo sus tests de integración en Vitest + Supertest y verificando que `npm test` quede en verde.

### Resultado y evidencias
- Plan aprobado y backend implementado en capas (`models`, `validators`, `services`, `controllers`, `routes`, `middleware`, `config`).
- Documentación de endpoints generada en `backend/api.md`.

- **Iteración de diagnóstico (tests):** Al ejecutar `npm test` en Windows, `MongoMemoryServer` superó los `10000ms` por defecto en el hook `beforeAll`. Se ajustó `vitest.config.js` (`hookTimeout` / ejecución secuencial) y `tests/setup.js` (`mongoServer?.stop()`) sin modificar la lógica de negocio ni las aserciones de prueba.
- **Verificación:** `npm test` ejecutado con **47/47 tests de integración pasando** (`health.test.js` y `products.test.js`).

- **Capturas:**

  - Planificación: `docs/capturas/01 plan back` a `04`
  - Ejecución de tests en verde: `docs/capturas/05-tests-backend.png` 

  ## Prompt 2 — Planificación y desarrollo del Frontend

### Objetivo
Planificar y construir el frontend completo de la app **Control de Stock** en `frontend/`, conectado a la API REST del backend (`backend/api.md`) y cubriendo las historias `STOCK-01` a `STOCK-06` definidas en `docs/user-stories.md`.

### Contexto
- Monorepo con `backend/` (ya implementado, probado con 47/47 tests en verde y documentado en `backend/api.md`) y `frontend/`.
- Stack: React (JavaScript ESM, sin TypeScript) con Vite y estilos CSS limpios/responsivos.
- Leé `CLAUDE.md`, `frontend/CLAUDE.md` (si existe), `docs/user-stories.md` y `backend/api.md` antes de proponer cualquier cambio para respetar contratos de API, arquitectura y reglas del proyecto.

### Requerimientos funcionales y de interfaz
- **Diseño limpio y sin ruido visual:** Interfaz clara, directa y fácil de operar para control de inventario, con buena jerarquía visual y estados claros (`loading`, `empty`, `error`, `success`).
- **Indicador de estado del sistema (`STOCK-06`):** Mostrar estado de conexión con la API/base de datos consumiendo `GET /api/health`.
- **Alta de producto (`STOCK-01`):** Formulario controlado para crear productos (`name`, `price`, `stock`, `minStock`) con validación en cliente y manejo de errores `400` del servidor.
- **Listado general y filtro/alerta de stock bajo (`STOCK-02` y `STOCK-05`):**
  - Mostrar todos los productos (`GET /api/products`) y resaltar claramente los que tienen `stock < minStock`.
  - Vista o pestaña/filtro dedicado para **Stock bajo** consumiendo `GET /api/products/low-stock` (ordenados por urgencia, mostrando el déficit).
- **Registrar venta (`STOCK-03`) y reposición (`STOCK-04`):**
  - Acciones rápidas por producto para vender `N` unidades (`PATCH /api/products/:id/sell`) y reponer `N` unidades (`PATCH /api/products/:id/restock`).
  - Mostrar mensaje claro cuando el backend devuelve `409 Conflict` (stock insuficiente, indicando el stock disponible) o `400` (cantidad inválida).
- **Configuración:** Usar variable de entorno `VITE_API_URL` (con `frontend/.env.example` y `.env` en `.gitignore`).

### Restricciones
- **Plan antes de código:** Primero presentame el plan completo (estructura de carpetas en `frontend/`, dependencias a instalar, componentes, servicios API y flujo de pantallas) y esperá mi aprobación explícita antes de escribir código.
- No ejecutes `npm install` ni comandos de terminal sin pedirme permiso antes.
- No agregues funcionalidades fuera de `STOCK-01` a `STOCK-06` ni modifiques nada dentro de `backend/`.

### Forma de trabajo
1. Mostrame el plan detallado del frontend y esperá mi aprobación.
2. Una vez aprobado, creá la estructura base y los archivos de `frontend/` (`package.json`, `vite.config.js`, `.env.example`, servicios API, componentes y estilos) de forma limpia y modular.


### Resultado y evidencias (Frontend)
- **Planificación previa aprobada:** Copilot analizó `CLAUDE.md`, `docs/user-stories.md` y `docs/api.md` y presentó la arquitectura modular del frontend (`services/api.js`, `hooks/`, `components/`, `pages/InventoryPage.jsx`) antes de escribir código.
- **Implementación:** Se construyó la aplicación en React + Vite con indicador de salud de la API (`STOCK-06`), alta controlada de productos (`STOCK-01`), listado general y vista de stock bajo ordenada por déficit (`STOCK-02` y `STOCK-05`), y acciones de venta/reposición con manejo de errores `400` y `409 Conflict` (`STOCK-03` y `STOCK-04`), sin modificar `backend/`.
- **Iteración y pruebas unitarias/integración de componentes:** Tras la primera ejecución (`5 failed | 4 passed`), se compartió la salida completa de Vitest con Copilot para corregir mocks y expectativas en las suites de pruebas. En la segunda ejecución pasaron **3/3 archivos y 9/9 tests en verde** (`ProductForm.test.jsx`, `StockActions.test.jsx` e `InventoryPage.test.jsx`).
- **Capturas asociadas:**
  - `docs/capturas/06-plan-frontend.png` (Plan de arquitectura del frontend propuesto por Copilot)
  - `docs/capturas/08-tests-frontend.png` (Ejecución exitosa de los 9 tests del frontend en Vitest)