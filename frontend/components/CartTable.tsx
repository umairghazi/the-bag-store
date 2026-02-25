'use client';

import Image from 'next/image';
import { CartItem } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import styles from './CartTable.module.css';

interface CartTableProps {
  items: CartItem[];
}

export default function CartTable({ items }: CartTableProps) {
  const { removeFromCart } = useCartStore();
  const [removing, setRemoving] = useState<string | null>(null);

  const handleRemove = async (productId: string) => {
    setRemoving(productId);
    try {
      await removeFromCart(productId);
    } catch (error) {
      alert('Failed to remove item');
    } finally {
      setRemoving(null);
    }
  };

  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Image</th>
            <th>Price</th>
            <th>Discount</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.productId}>
              <td>{item.productName}</td>
              <td>
                <Image
                  src={item.productImage.startsWith('http') ? item.productImage : `http://localhost:3001${item.productImage}`}
                  alt={item.productName}
                  width={80}
                  height={80}
                  className={styles.productImage}
                />
              </td>
              <td>${item.productPrice.toFixed(2)}</td>
              <td>{item.productDiscount}%</td>
              <td>{item.quantity}</td>
              <td>${item.subtotal.toFixed(2)}</td>
              <td>
                <button
                  onClick={() => handleRemove(item.productId)}
                  className={styles.removeBtn}
                  disabled={removing === item.productId}
                >
                  {removing === item.productId ? 'Removing...' : 'Remove'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
