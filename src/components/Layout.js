'use client';

import Link from 'next/link';
import styles from '../styles/blog.module.css';

export default function Layout({ children }) {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <div className={styles.header__inner}>
          <Link href="/" className={styles.header__brand}>
            My Blog
          </Link>
          <nav className={styles.header__nav}>
            <Link href="/blog" className={styles.header__link}>
               ← Back to Blog
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <small>© {new Date().getFullYear()} My Blog — Built with Next.js</small>
      </footer>
    </div>
  );
}
