import Link from "next/link";
import styles from "./WhyHireme.module.css";

export default function WhyHireMe() {
  return (
    <section className={styles.whySection}>
      <div className={`${styles.blob} ${styles.blobBlueRight}`} />

      {/* Left — text */}
      <div className={styles.whyLeft}>
        <h2 className={styles.whyTitle}>Why Should You Hire Me?</h2>

        <p className={styles.whyItalic}>
          I have completed over <strong>400+</strong> projects and worked with
          hundreds of clients all over the world including, The USA, Dubai,
          Panama, Switzerland, and the UK.
        </p>

        <p className={styles.whyText}>
          I&apos;m <strong>highly experienced</strong> in the customization of
          any WordPress-based themes, plugins, and add-ons. I can work with any
          page builder application like{" "}
          <strong>WPbakery Page Builder, Elementor</strong> and others. Also,
          I&apos;m very fluent in working in{" "}
          <strong>GoDaddy, Bluehost, NameCheap, Hostkey</strong>, etc. based
          web application dashboards.
        </p>

        <p className={styles.whyText}>
          I have expertise working in any{" "}
          <strong>VPS servers, cPanel, Google, Bing</strong> search console, and
          related fields in <strong>SEO</strong>. Good understanding of{" "}
          <strong>Digital marketing, SEO</strong>, and{" "}
          <strong>affiliate marketing</strong>. My clients always find me easy
          to communicate with and work with. I have a great{" "}
          <strong>reputation</strong> among my clients for providing{" "}
          <strong>excellent</strong> website services, professionally.
        </p>

        <p className={styles.whyItalic}>
          I&apos;ve been practicing website design and development since 2014. I
          have Worked on freelancing platforms like Upwork and Freelancer and
          currently working on Fiverr and for my regular clients.
        </p>

        <p className={styles.whyText}>
          I&apos;m highly experienced in web technologies and always working on
          improving my skills and the way I work. Now I know what is right for
          my clients and what is not. And I always give the best suggestions to
          my clients and answer lots (A Lot) of questions each day for the best
          possible output.
        </p>

        <div className={styles.whyBtns}>
          <Link href="/about" className={styles.btnOutline}>READ MORE</Link>
          <Link href="/portfolio" className={styles.btnOutline}>MY PORTFOLIO</Link>
          <Link href="/testimonials" className={styles.btnOutline}>TESTIMONIALS</Link>
        </div>
      </div>

      {/* Right — stacked portfolio placeholder */}
      <div className={styles.whyRight}>
        <div className={styles.portfolioStack}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={styles.stackCard}
              style={{
                transform: `rotate(${(i - 3) * 6}deg) translateY(${(i - 3) * 8}px)`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}