import Image from 'next/image';
import { Product } from '@/types';
import styles from './AdminProductTable.module.css';

interface AdminProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export default function AdminProductTable({ products, onEdit, onDelete }: AdminProductTableProps) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Model</th>
            <th>Price</th>
            <th>Discount</th>
            <th>Quantity</th>
            <th>Ordered</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={8} className={styles.noProducts}>
                No products found
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product._id}>
                <td>
                  <Image
                    src={product.image.startsWith('http') ? product.image : `http://localhost:3001${product.image}`}
                    alt={product.name}
                    width={60}
                    height={60}
                    className={styles.productImage}
                  />
                </td>
                <td>{product.name}</td>
                <td>{product.model}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.discount}%</td>
                <td>{product.quantity}</td>
                <td>{product.ordered}</td>
                <td>
                  <div className={styles.actions}>
                    <button onClick={() => onEdit(product)} className={styles.editBtn}>
                      Edit
                    </button>
                    <button onClick={() => onDelete(product._id)} className={styles.deleteBtn}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
