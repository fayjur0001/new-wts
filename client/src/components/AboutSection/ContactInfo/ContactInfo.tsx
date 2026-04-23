import React from 'react';
import styles from './ContactInfo.module.css';

const ContactInfo = () => {
  return (
    <div className={styles.wrapper}>
      <h4 className={styles.heading}>Contact</h4>
      <ul className={styles.list}>
        <li className={styles.item}>
          <span className={styles.label}>WhatsApp:</span>
          <a
            href="https://wa.me/8801XXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            Tareque Yousuf
          </a>
        </li>
        <li className={styles.item}>
          <span className={styles.label}>Email:</span>
          <a
            href="mailto:Projects@tyinteractive.com"
            className={styles.link}
          >
            Projects@tyinteractive.com
          </a>
        </li>
      </ul>
    </div>
  );
};

export default ContactInfo;