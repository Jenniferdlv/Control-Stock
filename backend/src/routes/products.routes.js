import { Router } from 'express';
import {
  createProductController,
  listLowStockProductsController,
  listProductsController,
  restockProductController,
  sellProductController,
} from '../controllers/products.controller.js';
import { asyncHandler } from '../middleware/async-handler.js';

const router = Router();

router.get('/low-stock', asyncHandler(listLowStockProductsController));
router.post('/', asyncHandler(createProductController));
router.get('/', asyncHandler(listProductsController));
router.patch('/:id/sell', asyncHandler(sellProductController));
router.patch('/:id/restock', asyncHandler(restockProductController));

export default router;
