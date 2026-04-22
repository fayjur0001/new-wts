import styles from "./Services.module.css";

const services = [
  {
    icon: "🖥️",
    iconBg: "#f5a623",
    title: "Website Design & Development",
    desc: "I'll design and develop the website that you have been dreaming of for so long.",
  },
  {
    icon: "⚙️",
    iconBg: "#4fc3f7",
    title: "Website Maintenance",
    desc: "I'll do your website maintenance and updating works on a monthly basis fee.",
  },
  {
    icon: "🌐",
    iconBg: "#66bb6a",
    title: "Server, Domain & SSL Configuration",
    desc: "I'll configure your server, connect domain and configure or debug SSL issues.",
  },
];

export default function Services() {
  return (
    <section className={styles.servicesSection}>
      <div className={`${styles.blob} ${styles.blobBlueLeft}`} />

      {/* Left — profile image placeholder */}
      <div className={styles.imageCol}>
        <div className={styles.profileImgWrapper}>
          {/* Replace these divs with <Image> when photos are ready */}
          <div className={styles.profileImgPlaceholder} />
          <div className={styles.profileImgBg} />
          <div className={styles.experienceBadge}>
            <span className={styles.expNumber}>10</span>
            <span className={styles.expText}>
              YEARS OF
              <br />
              EXPERIENCE
            </span>
          </div>
        </div>
      </div>

      {/* Right — service cards */}
      <div className={styles.cardsCol}>
        {services.map((s, i) => (
          <div key={i} className={styles.serviceCard}>
            <div
              className={styles.serviceIcon}
              style={{ background: s.iconBg }}
            >
              {s.icon}
            </div>
            <div className={styles.serviceText}>
              <h3 className={styles.serviceTitle}>{s.title}</h3>
              <p className={styles.serviceDesc}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}