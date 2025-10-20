import { Request, Response } from 'express';
import { ProductService } from '../services/productService';
import { prisma } from '../index';

export class ProductController {
  static async createProduct(req: Request, res: Response) {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0) {
        return res.status(400).json({ error: 'At least one image is required' });
      }
      const data = req.body || {};
      const product = await ProductService.createProduct(data, (req as any).user.id, files);

      // Create notification for admin about new product submission
      const adminUsers = await prisma.user.findMany({
        where: { role: 'ADMIN' }
      });

      for (const admin of adminUsers) {
        await prisma.notification.create({
          data: {
            userId: admin.id,
            message: `Nouveau produit soumis pour modération: "${data.title}"`,
            type: 'PRODUCT_SUBMITTED'
          }
        });
      }

      res.status(201).json({ product });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getProducts(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, ...filters } = req.query;
      const result = await ProductService.getProducts(filters, Number(page), Number(limit));
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getUserProducts(req: Request, res: Response) {
    try {
      const products = await ProductService.getUserProducts((req as any).user.id);
      res.json({ products });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getProductById(req: Request, res: Response) {
    try {
      const product = await ProductService.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      // Increment view count
      await ProductService.incrementViews(req.params.id);

      res.json({ product });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  static async updateProduct(req: Request, res: Response) {
    try {
      const product = await ProductService.updateProduct(req.params.id, req.body, (req as any).user.id);
      res.json({ product });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async deleteProduct(req: Request, res: Response) {
    try {
      await ProductService.deleteProduct(req.params.id, (req as any).user.id);
      res.json({ message: 'Product deleted' });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
