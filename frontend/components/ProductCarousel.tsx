'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import styles from './ProductCarousel.module.css';

interface ProductCarouselProps {
  products: Product[];
}

export default function ProductCarousel({ products }: ProductCarouselProps) {
  return (
    <div className={styles.productCarousel}>
      {products.map((product) => (
        <div key={product._id} className={styles.singleProduct}>
          <div className={styles.productFImage}>
            <Link href={`/products/${product._id}`}>
              <Image
                src={product?.image?.startsWith('http') ? product?.image : `http://localhost:3001${product.image}`}
                alt={product.name}
                width={300}
                height={300}
                className={styles.productImage}
              />
            </Link>
          </div>
          <h3>
            {product.model} {product.name}
          </h3>
        </div>
      ))}
    </div>
  );
}
