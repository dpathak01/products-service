import type { Request, Response } from 'express';
import { ProductService } from './product.service.js';

/**
 * NOTE:
 * - req.user is available via express.d.ts augmentation
 * - req.files is added by multer
 */
export class ProductController {
  static create = async (req: Request, res: Response): Promise<void> => {
    const files = req.files as Express.Multer.File[] | undefined;
    const images = files?.map((file) => file.path) ?? [];

    const product = await ProductService.create(
      { ...req.body, images },
      req.user!.sub
    );

    res.status(201).json(product);
  };

  static list = async (_req: Request, res: Response): Promise<void> => {
    const products = await ProductService.list();

    // Wrap the array inside an object
    res.status(200).json({ products, count: products.length });
  };


  static get = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    const product = await ProductService.get(id);

    if (!product) {
      res.status(404).json({ message: 'Product not found', id });
      return;
    }

    res.status(200).json(product);
  };


  static update = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const updated = await ProductService.update(id, req.body);
    res.json(updated);
  };

  static remove = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const deleted = await ProductService.remove(id);

    if (!deleted) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    res.status(200).json({ message: 'Product deleted successfully', id });
  };


}
