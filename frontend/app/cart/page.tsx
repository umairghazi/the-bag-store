'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import CartTable from '@/components/CartTable';
import LoadingSpinner from '@/components/LoadingSpinner';
import styles from './page.module.css';

export default function CartPage() {
  const { isAuthenticated } = useAuthStore();
  const { items, total, fetchCart, emptyCart, isLoading } = useCartStore();
  const router = useRouter();
  const [emptying, setEmptying] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    fetchCart();
  }, [isAuthenticated, fetchCart, router]);

  const handleEmptyCart = async () => {
    if (window.confirm('Are you sure you want to empty your cart?')) {
      setEmptying(true);
      try {
        await emptyCart();
      } catch (error) {
        alert('Failed to empty cart');
      } finally {
        setEmptying(false);
      }
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className={styles.cartArea}>
      <div className={styles.container}>
        <h2>Shopping Cart</h2>
        {items.length === 0 ? (
          <p className={styles.emptyCart}>Your cart is empty.</p>
        ) : (
          <>
            <CartTable items={items} />
            <div className={styles.cartActions}>
              <button onClick={handleEmptyCart} className={styles.emptyBtn} disabled={emptying}>
                {emptying ? 'Emptying...' : 'Empty Cart'}
              </button>
              <div className={styles.total}>
                <strong>Total: ${total.toFixed(2)}</strong>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
