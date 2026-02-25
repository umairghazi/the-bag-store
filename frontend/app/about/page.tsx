import styles from './page.module.css';

export default function AboutPage() {
  return (
    <div className={styles.aboutArea}>
      <div className={styles.container}>
        <div className={styles.aboutContent}>
          <h1>About TheBagStore</h1>
          <p>
            Welcome to TheBagStore, your premier destination for high-quality bags and accessories.
            We offer a wide selection of premium bags from top brands including Fossil, Frye, Burberry,
            Bosca, Aldo, Paul Smith, and Louis Vuitton.
          </p>
          <p>
            Our mission is to provide you with the finest selection of bags that combine style,
            functionality, and durability. Whether you're looking for a professional briefcase,
            a stylish messenger bag, or a weekend travel bag, we have something for everyone.
          </p>
          <h2>Why Choose Us?</h2>
          <ul>
            <li>30 Days Return Policy</li>
            <li>Free Shipping on All Orders</li>
            <li>Secure Payment Processing</li>
            <li>New Products Added Regularly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
