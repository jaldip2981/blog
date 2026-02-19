import { notFound } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/Layout';
import Comments from '@/components/Comments';
import PostActions from '@/components/PostActions';
import { getPostBySlug, getAllSlugs } from '@/lib/posts';
import styles from '@/styles/blog.module.css';

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <Layout>
      <article className={styles.post}>
        <header className={styles.post__header}>
          <h1 className={styles.post__title}>{post.title}</h1>
          <time dateTime={post.date} className={styles.post__date}>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </header>
        <div
          className={styles.post__body}
          dangerouslySetInnerHTML={{ __html: simpleMarkdownToHtml(post.content) }}
        />
        <PostActions content={post.content} />
        <Comments slug={post.slug} />
      </article>
      {/* <p className={styles.post__back}>
        <Link href="/blog" className={styles.header__link}>
          ← Back to Blog
        </Link>
      </p> */}
    </Layout>
  );
}

function simpleMarkdownToHtml(md: string): string {
  const blocks = md.split(/\n\n+/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      const lines = block.split(/\n/).map((l) => l.trim()).filter(Boolean);
      const first = lines[0] ?? '';
      if (first.startsWith('# ')) return `<h2>${escapeHtml(first.slice(2))}</h2>`;
      if (first.startsWith('## ')) return `<h3>${escapeHtml(first.slice(3))}</h3>`;
      if (first.startsWith('- ')) {
        const items = lines.filter((l) => l.startsWith('- '));
        const list = items.map((l) => `<li>${escapeHtml(l.slice(2))}</li>`).join('');
        return `<ul>${list}</ul>`;
      }
      return `<p>${lines.map((l) => escapeHtml(l)).join('<br />')}</p>`;
    })
    .join('');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
