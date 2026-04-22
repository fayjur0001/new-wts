import styles from "./Clients.module.css";

const clients = [
  "Xplortci", "Wings", "Heartland Real Estate", "SPLF", "Trucker Nomad 360",
  "PetsBiolic", "Sonic Relief", "Solarmate Lights", "Sell Smarter",
  "RE/MAX", "Creative's", "GBR", "DeFrancorp", "Engeenuity",
  "Real Estate Syndicate", "Fine", "Gastrointestique", "Iron Butterfly",
  "BIA", "Bellezini", "BeatClouds", "AmazingForum", "MOTIV8 FITNESS",
  "New Homes", "BitShoot", "Sarah Pie", "Waltzer", "Caugie Marie",
  "Dream On Charles", "FOOTBALL- SYEQ", "Lease Group of Long & Foster",
  "MP Myrear and Partners", "Lorina Albarado", "Caibert",
];

export default function Clients() {
  return (
    <section className={styles.clientsSection}>
      <h2 className={styles.clientsTitle}>Clients / Brands I&apos;ve Worked With</h2>
      <div className={styles.clientsGrid}>
        {clients.map((client, i) => (
          <div key={i} className={styles.clientLogo}>
            {/* Replace <span> with <Image> when logo files are ready */}
            <span>{client}</span>
          </div>
        ))}
      </div>
    </section>
  );
}