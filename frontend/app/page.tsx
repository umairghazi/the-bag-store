import { productsAPI } from '@/lib/api';
import ProductCarousel from '@/components/ProductCarousel';
import styles from './page.module.css';

export default async function Home() {
  const data = await productsAPI.getAll(1, 20);

  return (
    <div>
      <div className={styles.promoArea}>
        <div className={styles.zigzagBottom}></div>
        <div className={styles.container}>
          <div className={styles.row}>
            <div className={styles.promoItem}>
              <div className={styles.singlePromo}>
                <i className="fa fa-refresh"></i>
                <p>30 Days return</p>
              </div>
            </div>
            <div className={styles.promoItem}>
              <div className={styles.singlePromo}>
                <i className="fa fa-truck"></i>
                <p>Free shipping</p>
              </div>
            </div>
            <div className={styles.promoItem}>
              <div className={styles.singlePromo}>
                <i className="fa fa-lock"></i>
                <p>Secure payments</p>
              </div>
            </div>
            <div className={styles.promoItem}>
              <div className={styles.singlePromo}>
                <i className="fa fa-gift"></i>
                <p>New products</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.maincontentArea}>
        <div className={styles.zigzagBottom}></div>
        <div className={styles.container}>
          <div className={styles.row}>
            <div className={styles.latestProduct}>
              <h2 className={styles.sectionTitle}>Latest Products</h2>
              <ProductCarousel products={data.products} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
