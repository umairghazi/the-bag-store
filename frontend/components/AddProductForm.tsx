'use client';

import { useState, useEffect } from 'react';
import { adminAPI } from '@/lib/api';
import { Product } from '@/types';
import styles from './AddProductForm.module.css';

interface AddProductFormProps {
  product: Product | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddProductForm({ product, onClose, onSuccess }: AddProductFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    price: '',
    discount: '',
    quantity: '',
    description: '',
    url: '',
  });
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        model: product.model,
        price: product.price.toString(),
        discount: product.discount.toString(),
        quantity: product.quantity.toString(),
        description: product.description,
        url: product.url || '',
      });
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // const data = new FormData();
      // data.append('name', formData.name);
      // data.append('model', formData.model);
      // data.append('price', formData.price);
      // data.append('discount', formData.discount);
      // data.append('quantity', formData.quantity);
      // data.append('description', formData.description);
      // if (formData.url) {
      //   data.append('url', formData.url);
      // }
      // if (image) {
      //   data.append('image', image);
      // }
      const data = {
        name: formData.name,
        model: formData.model,
        price: formData.price,
        discount: formData.discount,
        quantity: formData.quantity,
        description: formData.description,
        url: formData.url,
      };
      if (product) {
        await adminAPI.updateProduct(product._id, data);
      } else {
        await adminAPI.createProduct(data);
      }

      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>{product ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Product Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="model">Model</label>
            <input
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="price">Price</label>
              <input
                type="number"
                id="price"
                name="price"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="discount">Discount (%)</label>
              <input
                type="number"
                id="discount"
                name="discount"
                min="0"
                max="100"
                value={formData.discount}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="quantity">Quantity</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                min="0"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="url">Product URL (optional)</label>
            <input
              type="url"
              id="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
            />
          </div>
{/* 
          <div className={styles.formGroup}>
            <label htmlFor="image">Product Image {product && '(leave empty to keep current)'}</label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              required={!product}
            />
          </div> */}

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.formActions}>
            <button type="button" onClick={onClose} className={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
