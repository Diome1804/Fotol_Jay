import { Router } from 'express';
import { AdminController } from '../controllers/adminController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { adminMiddleware } from '../middlewares/adminMiddleware';

const router = Router();

router.get('/users', authMiddleware, adminMiddleware, AdminController.getAllUsers);
router.put('/users/:id/role', authMiddleware, adminMiddleware, AdminController.updateUserRole);

export default router;
