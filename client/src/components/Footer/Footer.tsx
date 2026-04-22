import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Packages", href: "/packages" },
  { label: "Hire Me", href: "/hire-me" },
  { label: "Blog", href: "/blog" },
  { label: "Sitemap", href: "/sitemap" },
];

const socialLinks = [
  { icon: "f", href: "https://facebook.com", label: "Facebook", color: "#1877f2" },
  { icon: "𝕏", href: "https://x.com", label: "X (Twitter)", color: "#000" },
  { icon: "📷", href: "https://instagram.com", label: "Instagram", color: "#e1306c" },
  { icon: "▶", href: "https://youtube.com", label: "YouTube", color: "#ff0000" },
  { icon: "in", href: "https://linkedin.com", label: "LinkedIn", color: "#0077b5" },
  { icon: "💬", href: "https://wa.me/", label: "WhatsApp", color: "#25d366" },
  { icon: "📞", href: "viber://", label: "Viber", color: "#7360f2" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {/* Logo */}
        <div className={styles.logoWrapper}>
          {/* <Image
            src="/logo.png"
            alt="Tareque Yousuf Logo"
            width={180}
            height={180}
            className={styles.logo}
          /> */}
        </div>

        {/* Social Icons */}
        <div className={styles.socialWrapper}>
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className={styles.socialIcon}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Email */}
        <p className={styles.email}>
          Email:{" "}
          <a href="mailto:Projects@tyinteractive.com">
            Projects@tyinteractive.com
          </a>
        </p>

        {/* Nav Links */}
        <nav className={styles.nav}>
          {navLinks.map((link, index) => (
            <span key={link.href} className={styles.navItem}>
              <Link href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
              {index < navLinks.length - 1 && (
                <span className={styles.separator}>|</span>
              )}
            </span>
          ))}
        </nav>
      </div>

      {/* Copyright Bar */}
      <div className={styles.copyright}>
        <p>
          © 2014-Present, TYInteractive (Tareque Yousuf Interactive) | All Rights Reserved |
          No part of this site may be reproduced without permission | Contents are DMCA Protected.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className={styles.cta}>
        <p>Discuss A Project With Tareque Yousuf</p>
      </div>
    </footer>
  );
}