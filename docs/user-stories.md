STOCK-01 Crear un producto en el inventario
Como encargado de stock quiero cargar un producto nuevo con su nombre, precio, stock inicial y stock mínimo para registrar los artículos disponibles para operar y controlar.

Criterios de aceptación

[ ] Al enviar un producto con name no vacío, price >= 0, stock >= 0 (entero) y minStock >= 0 (entero), el sistema lo crea con estado HTTP 201 y lo muestra en el listado.

[ ] Al recargar la página o consultar el listado, el producto creado permanece guardado en la base de datos.

[ ] Si name está vacío o contiene solo espacios, el sistema rechaza la creación con código HTTP 400 y no guarda el producto.

[ ] Si price es negativo o stock o minStock son negativos o no enteros, el sistema rechaza la creación con código HTTP 400 y no guarda el producto.

STOCK-02 Listar todos los productos registrados
Como encargado de stock quiero ver el listado completo de productos con su nombre, precio, stock actual y stock mínimo para consultar rápidamente la situación general del inventario.

Criterios de aceptación

[ ] Cuando existen productos cargados, el sistema devuelve código HTTP 200 y muestra cada producto con su name, price, stock y minStock.

[ ] Cuando no hay productos cargados, el sistema responde con código HTTP 200 y muestra un estado vacío claro indicando que no hay productos registrados.

[ ] Mientras se solicitan los productos, se muestra un indicador de carga visible hasta recibir la respuesta.

[ ] Si ocurre un error al obtener el listado, se muestra un mensaje de error comprensible en la interfaz.

STOCK-03 Registrar la venta de N unidades de un producto
Como operador de ventas quiero registrar la venta de N unidades de un producto existente para descontar automáticamente las unidades vendidas del stock disponible sin generar saldos negativos.

Criterios de aceptación

[ ] Al registrar una venta de N unidades (N entero mayor a 0) cuando stock >= N, el sistema descuenta N del stock, responde con código HTTP 200 y refleja el nuevo stock actualizado.

[ ] Al vender exactamente la totalidad del stock disponible (N === stock), la operación se acepta y el stock final queda en 0.

[ ] Si se intenta vender más unidades que el stock actual (N > stock), el sistema rechaza la operación (HTTP 400 o 409), no modifica el stock e informa cuántas unidades hay disponibles.

[ ] Si N es 0, negativo o no es un entero válido, el sistema rechaza la operación con código HTTP 400 sin alterar el stock.

[ ] Si el producto no existe, el sistema responde con código HTTP 404 (o 400 si el identificador tiene formato inválido).

STOCK-04 Reponer N unidades de un producto
Como encargado de depósito quiero reponer N unidades de un producto existente para actualizar el stock disponible cuando ingresa mercadería.

Criterios de aceptación

[ ] Al reponer N unidades (N entero mayor a 0) sobre un producto existente, el sistema suma N al stock, responde con código HTTP 200 y persiste el nuevo valor.

[ ] Si N es 0, negativo o no es un entero válido, el sistema rechaza la reposición con código HTTP 400 y mantiene el stock sin cambios.

[ ] Si el producto no existe, el sistema responde con código HTTP 404 (o 400 si el identificador tiene formato inválido).

STOCK-05 Listar productos con stock por debajo del mínimo
Como supervisor de stock quiero consultar los productos cuyo stock actual está por debajo del stock mínimo ordenados por urgencia para priorizar qué artículos reponer primero.

Criterios de aceptación

[ ] El sistema devuelve únicamente los productos cuyo stock es menor que minStock (o cumple la regla definida de stock por debajo del mínimo) con código HTTP 200.

[ ] Los productos devueltos aparecen ordenados por urgencia (mayor faltante respecto al mínimo o menor disponibilidad primero).

[ ] Si ningún producto está por debajo de su minStock, el sistema responde con código HTTP 200 y muestra un estado vacío indicando que no hay productos bajo el mínimo.

STOCK-06 Verificar el estado del servicio y la base de datos
Como desarrollador o revisor técnico quiero consultar el estado de salud de la API y su conexión a la base de datos para comprobar rápidamente si el backend está operativo y conectado.

Criterios de aceptación

[ ] Al consultar el endpoint de salud del backend, el sistema responde con código HTTP 200 aun si la base de datos no está conectada.

[ ] La respuesta indica de forma explícita si la base de datos está conectada o desconectada ("connected" o "disconnected").