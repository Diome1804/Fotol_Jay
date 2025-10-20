import { Router } from 'express';
import { ProductController } from '../controllers/productController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { upload } from '../middlewares/uploadMiddleware';

const router = Router();

router.get('/', ProductController.getProducts);
router.get('/my', authMiddleware, ProductController.getUserProducts);
router.get('/:id', ProductController.getProductById);
router.post('/', authMiddleware, upload.array('images', 5), ProductController.createProduct);
router.put('/:id', authMiddleware, ProductController.updateProduct);
router.delete('/:id', authMiddleware, ProductController.deleteProduct);

export default router;
