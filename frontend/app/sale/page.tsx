import { productsAPI } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Pagination from '@/components/Pagination';
import styles from './page.module.css';

interface SalePageProps {
  searchParams: { page?: string };
}

export default async function SalePage({ searchParams }: SalePageProps) {
  const page = Number(searchParams.page) || 1;
  const limit = 4;
  const data = await productsAPI.getSale(page, limit);

  return (
    <>
      <div className={styles.productBigTitleArea}>
        <div className={styles.container}>
          <div className={styles.row}>
            <div className={styles.productBitTitle}>
              <h2>Products on Sale</h2>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.singleProductArea}>
        <div className={styles.container}>
          <div className={styles.row}>
            {data.products.length === 0 ? (
              <p className={styles.noProducts}>No products on sale at the moment.</p>
            ) : (
              data.products.map((product) => (
                <div key={product._id} className={styles.productCol}>
                  <ProductCard product={product} />
                </div>
              ))
            )}
          </div>
          {data.products.length > 0 && (
            <Pagination
              currentPage={data.pagination.page}
              totalPages={data.pagination.totalPages}
              basePath="/sale"
            />
          )}
        </div>
      </div>
    </>
  );
}
