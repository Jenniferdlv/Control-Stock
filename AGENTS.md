# Instrucciones para el Agente (Copilot)
Antes de planificar o escribir código, leé obligatoriamente `CLAUDE.md`, `backend/CLAUDE.md`, `frontend/CLAUDE.md`, `docs/user-stories.md` y las skills ubicadas en `.claude/skills/`.

# Stock Control App

Aplicación web de control de stock (Opción B) para el módulo integrador.

## Stack
- MongoDB + Express + React (Vite) + Node.js.
- JavaScript con ESM (`import` / `export`), sin TypeScript.

## Estructura
- `frontend/`: app React (Vite). Ver `frontend/CLAUDE.md`.
- `backend/`: API Express + Mongoose. Ver `backend/CLAUDE.md`.
- `docs/`: requerimientos, historias de usuario, prompts, API y reflexión.
- `.claude/skills/`: flujos de trabajo reutilizables (`SKILL.md`).

## Reglas
- Antes de escribir código, explicá qué entendiste y proponé un plan. Esperá mi aprobación.
- No agregues funcionalidades fuera de la historia, endpoint o tarea pedida.
- No instales librerías sin preguntar.
- Nunca escribas claves, tokens, contraseñas ni URIs reales en el código ni en archivos del repositorio.
- Cada historia o tarea se identifica como `STOCK-XX` (o según el tablero).
- Si un test falla, no modifiques el test sin preguntar: primero revisá y corregí el código.

## Convenciones generales
- Código y nombres de archivos en inglés; textos de la interfaz y documentación en español.
- Configuración solo por variables de entorno; cada app tiene su `.env.example` y el `.env` real no se versiona.
- Cada app tiene su propio `package.json`; los comandos se corren dentro de `frontend/` o `backend/`.
- Modelo `Product` con: `name`, `price`, `stock`, `minStock` (y sus equivalentes en documentación/UI en español).
- Reglas de stock: `stock` nunca puede ser negativo; vender exactamente todo el stock deja `stock` en `0`; vender más de lo disponible es error; reponer requiere cantidad `> 0`; cantidades `<= 0` son inválidas.