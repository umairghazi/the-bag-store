'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuthStore();
  const { addToCart, getCartCount } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showNoStockModal, setShowNoStockModal] = useState(false);

  const actualPrice = product?.price || 0;
  const discount = product?.discount || 0;
  const discountedPrice = actualPrice - actualPrice * (discount / 100);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      setShowModal(true);
      return;
    }

    if (product.quantity < 1) {
      setShowNoStockModal(true);
      return;
    }

    try {
      setLoading(true);
      await addToCart(product._id);
      await getCartCount();
    } catch (error: any) {
      if (error.response?.data?.error === 'No more items left in stock') {
        setShowNoStockModal(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.singleShopProduct}>
        <div className={styles.productUpper}>
          <Link href={`/products/${product._id}`}>
            <Image
              src={product.image.startsWith('http') ? product.image : `http://localhost:3001${product.image}`}
              alt={product.name}
              width={300}
              height={300}
              className={styles.productImage}
            />
          </Link>
        </div>
        <h2>
          <Link href={`/products/${product._id}`}>{product.name}</Link>
        </h2>
        <div className={styles.productCarouselPrice}>
          {discount > 0 ? (
            <>
              <ins>${discountedPrice.toFixed(2)}</ins>
              <del>${actualPrice.toFixed(2)}</del>
            </>
          ) : (
            <ins>${actualPrice.toFixed(2)}</ins>
          )}
          <span id={product._id}>
            <span id="items-left">{product.quantity}</span> items left in inventory
          </span>
        </div>
        <div className={styles.productOptionShop}>
          <button
            className={styles.addToCartButton}
            onClick={handleAddToCart}
            disabled={loading || product.quantity < 1}
          >
            {loading ? 'Adding...' : 'Add to cart'}
          </button>
        </div>
      </div>

      {showModal && (
        <div className={styles.modal} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h4>Login to access/add items to cart</h4>
              <button onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className={styles.modalBody}>
              <p>
                You are not logged in. Please <Link href="/login">login</Link> to add items to cart.
              </p>
            </div>
            <div className={styles.modalFooter}>
              <button onClick={() => setShowModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {showNoStockModal && (
        <div className={styles.modal} onClick={() => setShowNoStockModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h4>No more items</h4>
              <button onClick={() => setShowNoStockModal(false)}>&times;</button>
            </div>
            <div className={styles.modalBody}>
              <p>There are no more items left in the stock.</p>
            </div>
            <div className={styles.modalFooter}>
              <button onClick={() => setShowNoStockModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
