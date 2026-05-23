"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Audio", href: "/audio" },
  { name: "eCommerce", href: "/ecommerce" },
  { name: "Mobile Apps", href: "/mobile-apps" },
  { name: "Casinos", href: "/casinos" },
  { name: "Other", href: "/other" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Glass effect after 100px
      setIsScrolled(currentScrollY > 100);

      // Hide/Show logic
      if (currentScrollY > 300) {
        if (currentScrollY > lastScrollY && !isHidden) {
          setIsHidden(true);
        } else if (currentScrollY < lastScrollY && isHidden) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isHidden]);

  return (
    <>
      <header
        className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""} ${isHidden ? styles.headerHidden : ""}`}
      >
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMain}>VANTOR</span>
          <span className={styles.logoSub}>VENTURES</span>
        </Link>

        <nav className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${pathname === link.href ? styles.navLinkActive : ""}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className={styles.ctaButton}>
          Get Started <span className={styles.ctaArrow}>→</span>
        </Link>

        <div
          className={`${styles.mobileToggle} ${isMobileOpen ? styles.isOpen : ""}`}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          <div className={`${styles.hamburgerLine} ${styles.line1}`} />
          <div className={`${styles.hamburgerLine} ${styles.line2}`} />
        </div>
      </header>

      {isMobileOpen && (
        <div className={styles.mobileOverlay}>
          <nav className={styles.mobileNav}>
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => setIsMobileOpen(false)}
                style={{ animation: `fadeInUp 0.3s ease forwards ${index * 0.05}s`, opacity: 0 }}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className={styles.ctaButton}
              onClick={() => setIsMobileOpen(false)}
            >
              Get Started <span className={styles.ctaArrow}>→</span>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
