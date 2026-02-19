'use client';

import { useEffect, useState } from 'react';
import styles from '../styles/blog.module.css';

export default function Comments({ slug }) {
  const [comments, setComments] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setComments(null);
    fetch(`/api/comments/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch comments');
        return r.json();
      })
      .then((data) => mounted && setComments(data.comments))
      .catch((err) => mounted && setError(err.message));
    return () => (mounted = false);
  }, [slug]);

  if (error) {
    return (
      <section className={styles.comments}>
        <div className={styles.comments__error} role="alert">
          Error loading comments: {error}
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="comments-heading" className={styles.comments}>
      <h3 id="comments-heading" className={styles.comments__heading}>
        Comments
      </h3>
      {comments === null ? (
        <ul className={styles.comments__list} aria-busy="true">
          <li className={styles.comments__skeleton} />
          <li className={styles.comments__skeleton} />
        </ul>
      ) : comments.length === 0 ? (
        <p className={styles.comments__empty}>No comments yet.</p>
      ) : (
        <ul className={styles.comments__list}>
          {comments.map((c) => (
            <li key={c.id} className={styles.comments__item}>
              <strong className={styles.comments__author}>{c.author}</strong>
              <p className={styles.comments__text}>{c.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
