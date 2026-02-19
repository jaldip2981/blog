'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import styles from '../styles/blog.module.css';

const EditEditor = dynamic(() => import('@/components/EditEditor'), {
  loading: () => <p>Loading editor...</p>,
  ssr: false,
});

export default function PostActions({ content }) {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <>
      <div className={styles.actions}>
        <button
          className={styles.actions__edit}
          onClick={() => setShowEditor(!showEditor)}
          aria-label={showEditor ? 'Close editor' : 'Open editor'}
        >
          {showEditor ? 'Close Editor' : 'Edit'}
        </button>
      </div>

      {showEditor && <EditEditor initialContent={content} />}
    </>
  );
}
