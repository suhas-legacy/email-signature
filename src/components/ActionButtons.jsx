import React from 'react';
import styles from './ActionButtons.module.css';

export default function ActionButtons({ onCopy, onDownload }) {
  return (
    <div className={styles.actions}>
      <button className={`${styles.btn} ${styles.btnCopy}`} onClick={onCopy}>
        📋 Copy HTML for Email
      </button>
      <button className={`${styles.btn} ${styles.btnDownload}`} onClick={onDownload}>
        ⬇ Download HTML File
      </button>
    </div>
  );
}
