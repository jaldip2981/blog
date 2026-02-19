'use client';

import { useState } from 'react';
import styles from '../styles/blog.module.css';

export default function EditEditor({ initialContent = '' }) {
  const [value, setValue] = useState(initialContent);

  const handleSave = () => {
    console.log('Content saved:', value);
  };

  return (
    <aside className={styles.editor} aria-label="Edit content">
      <label className={styles.editor__label} htmlFor="editor-text">
        Edit Content
      </label>
      <textarea
        id="editor-text"
        className={styles.editor__textarea}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={10}
        placeholder="Edit your post content here..."
      />
      <div className={styles.editor__actions}>
        <button
          className={styles.editor__save}
          type="button"
          onClick={handleSave}
          aria-label="Save changes"
        >
          Save (Demo)
        </button>
      </div>
    </aside>
  );
}
