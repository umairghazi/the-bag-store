import { Router } from 'express';
import multer from 'multer';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsAdmin,
} from '../controllers/admin.controller';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(requireAdmin);

router.get('/admin/products', getAllProductsAdmin);
router.post('/admin/products', createProduct);
router.put('/admin/products/:id', updateProduct);
router.delete('/admin/products/:id', deleteProduct);

export default router;
