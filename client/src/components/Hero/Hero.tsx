import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Decorative blobs */}
      <div className={`${styles.blob} ${styles.blobOrange}`} />
      <div className={`${styles.blob} ${styles.blobBlue}`} />

      <div className={styles.heroLeft}>
        <h1 className={styles.heroHeading}>
          <span className={styles.colorPurple}>Fitness</span>
          <span className={styles.dot}> . </span>
          <span className={styles.colorBlue}>Business</span>
          <span className={styles.dot}> . </span>
          <span className={styles.colorOrange}>Portfolio</span>
          <br />
          <span className={styles.colorGreen}>E-commerce</span>
          <span className={styles.dot}> . </span>
          <span className={styles.colorRed}>Real Estate</span>
        </h1>
        <p className={styles.heroSub}>Maximizing Your Business Growth &amp; Sales</p>
        <div className={styles.heroBtns}>
          <Link href="/about" className={styles.btnOrange}>ABOUT ME</Link>
          <Link href="/hire-me" className={styles.btnOutline}>HIRE ME</Link>
        </div>
      </div>

      <div className={styles.heroRight}>
        {/* Portfolio grid placeholder — replace divs with <Image> when ready */}
        <div className={styles.portfolioGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <div key={i} className={styles.portfolioCell} />
          ))}
        </div>
      </div>
    </section>
  );
}