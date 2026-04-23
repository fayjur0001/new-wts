import React from 'react';
import styles from './CertificationList.module.css';

const certifications = [
  { name: 'Certified PHP Developer – LICT', period: 'May, 2016 – Feb, 2017' },
  { name: 'Web Development Courses – Udemy', period: 'Jan, 2014 – Jan, 2016' },
  { name: 'Web Development Courses – Lynda', period: 'Jan, 2014 – Jun, 2014' },
  { name: 'Web Design & Development Courses – YouTube', period: 'Since, 2013' },
];

const CertificationList = () => {
  return (
    <div className={styles.wrapper}>
      <h4 className={styles.heading}>Certifications</h4>
      <ul className={styles.list}>
        {certifications.map((cert, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.name}>{cert.name}</span>
            <span className={styles.period}>{cert.period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CertificationList;