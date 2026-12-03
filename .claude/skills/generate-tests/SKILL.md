---
name: generate-tests
description: Convierte criterios de aceptación en casos de prueba (tabla) y, tras aprobación, en tests de Vitest. Usala cuando haya que generar tests a partir de una historia STOCK-XX o de criterios de aceptación de control de stock.
---

# Generar tests desde criterios de aceptación

## Flujo
1. Obtené los criterios de aceptación de la historia (tablero o los que pase el usuario).
2. Convertí cada criterio en uno o más casos de prueba y mostrá la tabla.
3. Esperá la aprobación del usuario. No escribas tests antes.
4. Con la tabla aprobada, escribí los tests con Vitest.

## Tabla de casos
Columnas obligatorias:
`criterio | caso | entrada | resultado esperado | tipo`

- `criterio`: criterio de aceptación de origen (o su número).
- `caso`: descripción corta de lo que se prueba. Indicá si es feliz, de error o borde.
- `entrada`: valores concretos (body, params, props, interacción).
- `resultado esperado`: verificable con sí/no (código HTTP, cuerpo, texto en pantalla).
- `tipo`: `unitario`, `integracion` o `end-to-end`, indicando también `backend` o `frontend`.

## Casos borde (siempre incluirlos cuando apliquen)
- Vacío (`""`, campo ausente, `0` o negativo donde corresponda).
- Solo espacios (`"   "`).
- `null` o tipo incorrecto.
- Venta exacta de todo el stock disponible (`stock` final `0`).
- Venta superior al stock disponible (error + stock disponible informado).
- Reposición con `0` o número negativo (rechazada).
- `id` inexistente (`404`) e `id` con formato inválido (`400`).

## Escribir los tests
- Vitest. Backend: `supertest` sobre `app` (`backend/src/app.js`). Frontend: `@testing-library/react`.
- Archivos junto al código, con sufijo `.test.js` / `.test.jsx`.
- Nombres de `tests` y `describe` en español; código y archivos en inglés.
- Si el caso todavía no se puede ejecutar, escribilo como `it.todo('descripción')`.
- No implementes funcionalidades: esta skill solo genera tests.

## Si un test falla
No modifiques el test sin preguntar: primero revisá y corregí el código.