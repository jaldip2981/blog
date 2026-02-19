import Link from 'next/link';
import Layout from '@/components/Layout';
import { getAllPosts } from '@/lib/posts';
import styles from '@/styles/blog.module.css';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Layout>
      <div className={styles['blog-list']}>
        <h1 className={styles['blog-list__heading']}>Blog Posts</h1>
        <ul className={styles['blog-list__posts']}>
          {posts.map((post) => (
            <li key={post.slug} className={styles['blog-list__item']}>
              <Link href={`/blog/${post.slug}`} className={styles['blog-list__link']}>
                <h2 className={styles['blog-list__item-title']}>{post.title}</h2>
                <time dateTime={post.date} className={styles['blog-list__item-date']}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
