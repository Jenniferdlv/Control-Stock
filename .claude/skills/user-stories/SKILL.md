---
name: user-stories
description: Redacta historias de usuario con el formato Como/quiero/para y de 3 a 5 criterios de aceptación verificables. Usala cuando haya que escribir, completar o reformular historias del backlog de control de stock antes de cargarlas en Trello o en docs/user-stories.md.
---

# Historias de usuario — Control de stock

## Formato
`STOCK-XX Título corto en infinitivo`

**Como** <tipo de usuario> **quiero** <acción o capacidad> **para** <beneficio concreto>

**Criterios de aceptación**
- [ ] <criterio verificable>

## Reglas
- Una historia = una sola capacidad. Si hay dos, dividila.
- El beneficio ("para") explica el valor para el usuario, no repite la acción.
- Entre 3 y 5 criterios de aceptación. Ni menos ni más.
- Cada criterio es verificable: se puede probar con sí/no y sin interpretación. Incluí valores concretos (límites, códigos HTTP, mensajes) y evitá palabras vagas como "rápido", "amigable" o "correcto".
- Cubrí el caso feliz, al menos un caso de error o borde y la persistencia cuando aplique.
- Respetá las reglas del proyecto (`CLAUDE.md`): productos con `name`, `price`, `stock`, `minStock`; sin stock negativo; venta exacta a `0` permitida; venta mayor al stock rechazada mostrando stock disponible; reposición con cantidad `> 0`; listado bajo mínimo ordenado por urgencia.
- Identificá cada historia como `STOCK-XX`, continuando la numeración existente.
- No crees ni modifiques tarjetas de Trello sin aprobación; primero proponé las historias.
- Escribí en español, en lenguaje de usuario, sin detalles de implementación.