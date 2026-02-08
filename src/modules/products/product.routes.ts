import { Router } from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { upload } from '../../middlewares/upload.middleware.js';
import { ProductController } from './product.controller.js';
import { asyncHandler } from '../../utils/asyncHandler.js';

const router = Router();

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: List products
 */
router.get('/', asyncHandler(ProductController.list));

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create product
 *     security: [{ BearerAuth: [] }]
 */
router.post(
  '/',
  authenticate,
  upload.array('images', 5),
  asyncHandler(ProductController.create)
);

router.get('/:id', asyncHandler(ProductController.get));
router.put('/:id', authenticate, asyncHandler(ProductController.update));
router.delete('/:id', authenticate, asyncHandler(ProductController.remove));

export default router;
