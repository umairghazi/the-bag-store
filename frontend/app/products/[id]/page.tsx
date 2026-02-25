import { productsAPI } from '@/lib/api';
import ProductDetail from '@/components/ProductDetail';
import styles from './page.module.css';

interface ProductDetailPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const data = await productsAPI.getById(params.id);
  const product = data.product;
  return (
    <div className={styles.container}>
      <ProductDetail product={product} />
    </div>
  );
}
