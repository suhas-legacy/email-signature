import React from 'react';
import styles from './SignaturePreview.module.css';

export default function SignaturePreview({ html }) {
  return (
    <div className={styles.wrapper}>
      <div
        className={styles.preview}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
