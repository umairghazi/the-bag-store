'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { useEffect } from 'react';
import Cookies from 'js-cookie';
import styles from './Header.module.css';

export default function Header() {
  const { user, isAuthenticated, logout, checkAuth } = useAuthStore();
  const { totalItems, total, getCartCount } = useCartStore();

  useEffect(() => {
    checkAuth();
    // Avoid a guaranteed 401 on initial load for logged-out users.
    // If a token exists (returning user), we can safely fetch the cart count.
    if (Cookies.get('token')) {
      getCartCount();
    }
  }, [checkAuth, getCartCount]);

  return (
    <div className={styles.mainmenuArea}>
      <div className={styles.container}>
        <div className={styles.row}>
          <div className={styles.navbarCollapse}>
            <ul className={styles.nav}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/products">Catalog</Link>
              </li>
              <li>
                <Link href="/sale">On Sale</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/cart">
                  Cart - <span className={styles.cartAmount}>${total.toFixed(2)}</span>
                  <i className="fa fa-shopping-cart"></i>
                  <span className={styles.cartQuantity}>{totalItems} items</span>
                </Link>
              </li>
              {isAuthenticated && user?.role === 'admin' && (
                <li>
                  <Link href="/admin">Admin</Link>
                </li>
              )}
              {isAuthenticated ? (
                <li>
                  <button onClick={logout} className={styles.logoutBtn}>
                    Logout
                  </button>
                </li>
              ) : (
                <li>
                  <Link href="/login">Login</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
