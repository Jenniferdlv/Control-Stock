# Reflexión del Proyecto - Control-Stock

1. Decisiones propias vs. decisiones delegadas a Claude:
Definí el dominio del sistema ("Control-Stock"), las historias de usuario, la regla de negocio para alertas de bajo mínimo (`stock < stockMinimo`), la estructura de carpetas en capas (`routes`, `controllers`, `services`, `models`) y el diseño visual oscuro ("Galaxia Violeta"). Delegué en Claude la generación inicial del boilerplate del backend y frontend, los esquemas de Mongoose, los validadores de entrada y la estructura base de los tests de integración y de componentes.

2. Error o problema encontrado y cómo lo detecté:
Al ejecutar la suite de tests del backend en Windows y conectar la base de datos en la nube, detecté dos inconvenientes: por un lado, `mongodb-memory-server` fallaba por timeout al intentar levantar la instancia local en memoria durante `vitest run`; por otro, al migrar a MongoDB Atlas, la conexión inicial falló por restricciones de IP en Network Access y variables de entorno mal referenciadas. Lo detecté al correr las pruebas en la terminal y verificar los logs de arranque del servidor.

3. Qué prompt funcionó mejor y por qué:
Los prompts más efectivos fueron los acotados por capa y con restricciones explícitas (por ejemplo, pedir cambios visuales únicamente sobre estilos y componentes de presentación sin tocar la lógica ni los selectores usados en los tests). Funcionaron mejor porque evitaron que la IA modificara archivos ya validados o rompiera contratos entre el frontend y la API.

4. Qué haría distinto al organizarme si empezara de nuevo:
Configuraría desde el primer día el repositorio Git con el `.gitignore`, el archivo `.env.example` y la conexión a MongoDB Atlas antes de generar código masivo, validando cada capa con pruebas unitarias e integración incrementales en lugar de dejar el despliegue y la documentación para el cierre.