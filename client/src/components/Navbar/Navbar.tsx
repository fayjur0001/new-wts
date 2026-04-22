"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "HOME",         href: "/",             icon: "🏠" },
  { label: "ABOUT",        href: "/about",         icon: "👤" },
  { label: "SERVICES",     href: "/services" },
  { label: "PACKAGES",     href: "/packages",      icon: "📦" },
  { label: "PORTFOLIO",    href: "/portfolio",     icon: "🗂️" },
  { label: "TESTIMONIALS", href: "/testimonials",  icon: "⭐" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      {/* Logo */}
      <div className={styles.logo}>
        <Image
          src="/logo.png"
          alt="TY Interactive Logo"
          width={48}
          height={48}
          className={styles.logoImg}
        />
      </div>

      {/* Desktop nav links */}
      <ul className={styles.navLinks}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={styles.navLink}>
              {link.icon && <span className={styles.navIcon}>{link.icon}</span>}
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <Link href="/discuss" className={styles.ctaBtn}>
        DISCUSS A PROJECT
      </Link>

      {/* Hamburger button — mobile only */}
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ""}`} />
        <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ""}`} />
        <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ""}`} />
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileNavLinks}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.icon && <span>{link.icon}</span>}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/discuss"
            className={styles.mobileCta}
            onClick={() => setMenuOpen(false)}
          >
            DISCUSS A PROJECT
          </Link>
        </div>
      )}
    </nav>
  );
}