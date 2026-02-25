import { productsAPI } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Pagination from '@/components/Pagination';
import styles from './page.module.css';

interface ProductsPageProps {
  searchParams: { page?: string };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const page = Number(searchParams.page) || 1;
  const limit = 4;
  const data = await productsAPI.getAll(page, limit, false);

  return (
    <>
      <div className={styles.productBigTitleArea}>
        <div className={styles.container}>
          <div className={styles.row}>
            <div className={styles.productBitTitle}>
              <h2>All Products</h2>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.singleProductArea}>
        <div className={styles.container}>
          <div className={styles.row}>
            {data.products.map((product) => (
              <div key={product._id} className={styles.productCol}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <Pagination
            currentPage={data.pagination.page}
            totalPages={data.pagination.totalPages}
            basePath="/products"
          />
        </div>
      </div>
    </>
  );
}
