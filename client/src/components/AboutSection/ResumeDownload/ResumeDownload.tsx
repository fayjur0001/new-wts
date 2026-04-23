import React from 'react';
import styles from './ResumeDownload.module.css';

const ResumeDownload = () => {
  return (
    <div className={styles.wrapper}>
      <h4 className={styles.heading}>My Resume</h4>
      <a href="/resume.pdf" download className={styles.btn}>
        <span className={styles.icon}>⬇</span>
        DOWNLOAD RESUME
      </a>
    </div>
  );
};

export default ResumeDownload;