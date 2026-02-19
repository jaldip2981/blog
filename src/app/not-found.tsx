import Link from 'next/link';
import Layout from '@/components/Layout';
import styles from '@/styles/blog.module.css';

export default function NotFound() {
  return (
    <Layout>
      <div className={styles['not-found']}>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link href="/blog" className={styles['not-found__link']}>
          Back to Blog
        </Link>
      </div>
    </Layout>
  );
}
