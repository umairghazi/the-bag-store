'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import styles from './ProductDetail.module.css';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const { isAuthenticated } = useAuthStore();
  const { addToCart, getCartCount } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showNoStockModal, setShowNoStockModal] = useState(false);

  const actualPrice = product.price;
  const discount = product.discount || 0;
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
      <div className={styles.productContent}>
        <div className={styles.productImages}>
          <Image
            src={product.image.startsWith('http') ? product.image : `http://localhost:3001${product.image}`}
            alt={product.name}
            width={500}
            height={500}
            className={styles.mainImage}
          />
        </div>

        <div className={styles.productInfo}>
          <h1>{product.name}</h1>
          <h3>{product.model}</h3>

          <div className={styles.price}>
            {discount > 0 ? (
              <>
                <span className={styles.discountedPrice}>${discountedPrice.toFixed(2)}</span>
                <span className={styles.originalPrice}>${actualPrice.toFixed(2)}</span>
                <span className={styles.discount}>{discount}% OFF</span>
              </>
            ) : (
              <span className={styles.discountedPrice}>${actualPrice.toFixed(2)}</span>
            )}
          </div>

          <div className={styles.stock}>
            <span>{product.quantity}</span> items left in inventory
          </div>

          <div className={styles.description}>
            <h4>Description</h4>
            <p>{product.description}</p>
          </div>

          {product.url && (
            <div className={styles.externalLink}>
              <a href={product.url} target="_blank" rel="noopener noreferrer">
                View on manufacturer's website
              </a>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            className={styles.addToCartBtn}
            disabled={loading || product.quantity < 1}
          >
            {loading ? 'Adding...' : 'Add to Cart'}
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
