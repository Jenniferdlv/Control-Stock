import cors from 'cors';
import express from 'express';
import healthRoutes from './routes/health.routes.js';
import productRoutes from './routes/products.routes.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';

const app = express();
const allowedOrigin = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());
app.use('/api/health', healthRoutes);
app.use('/api/products', productRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
