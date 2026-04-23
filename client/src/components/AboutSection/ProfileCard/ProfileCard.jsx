import React from 'react';
import styles from './ProfileCard.module.css';

const ProfileCard = () => {
  return (
    <div className={styles.profileCard}>
      <div className={styles.imgWrapper}>
        <img
          src="/profile.jpg"
          alt="MD Tareque Yousuf"
          className={styles.profileImg}
        />
        <p className={styles.imgCaption}>Tareque Yousuf In 2016</p>
      </div>

      <div className={styles.info}>
        <h2 className={styles.name}>MD TAREQUE YOUSUF</h2>
        <p className={styles.title}>Professional Web Designer &amp; Developer</p>
      </div>
    </div>
  );
};

export default ProfileCard;