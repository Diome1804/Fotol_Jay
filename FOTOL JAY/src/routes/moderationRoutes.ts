import { Router } from 'express';
import { getPendingProducts, approveProduct, rejectProduct } from '../controllers/moderationController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { moderatorMiddleware } from '../middlewares/moderatorMiddleware';

const router = Router();

router.get('/pending', authMiddleware, moderatorMiddleware, getPendingProducts);
router.put('/:id/approve', authMiddleware, moderatorMiddleware, approveProduct);
router.put('/:id/reject', authMiddleware, moderatorMiddleware, rejectProduct);

export default router;
