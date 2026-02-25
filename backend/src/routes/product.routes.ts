import { Router } from 'express';
import {
  getAllProducts,
  getProductById,
  getSaleProducts,
} from '../controllers/product.controller';

const router = Router();

router.get('/products', getAllProducts);
router.get('/products/sale', getSaleProducts);
router.get('/products/:id', getProductById);

export default router;
