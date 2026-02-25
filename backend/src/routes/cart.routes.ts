import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import {
  getCart,
  addToCart,
  removeFromCart,
  emptyCart,
  getCartItemCount,
} from '../controllers/cart.controller';

const router = Router();

// All cart routes require authentication
router.use(authenticate);

router.get('/cart', getCart);
router.get('/cart/count', getCartItemCount);
router.post('/cart', addToCart);
router.delete('/cart/:productId', removeFromCart);
router.delete('/cart', emptyCart);

export default router;
