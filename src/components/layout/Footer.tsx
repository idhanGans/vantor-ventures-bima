import Link from "next/link";
import styles from "./Footer.module.css";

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

const SERVICES = ["Audio", "eCommerce", "Mobile Apps", "Casinos", "Other"];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.companySection}>
          <div className={styles.footerLogo}>
            <span className={styles.footerLogoMain}>VANTOR</span>
            <span className={styles.footerLogoSub}>VENTURES</span>
          </div>
          <p className={styles.tagline}>
            Premium media buying and entertainment ecosystem delivering high-performance results globally.
          </p>
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialIcon}>ln</a>
            <a href="#" className={styles.socialIcon}>tw</a>
            <a href="#" className={styles.socialIcon}>ig</a>
          </div>
        </div>

        <div className={styles.navSection}>
          <span className={styles.sectionTitle}>Navigation</span>
          <div className={styles.footerLinks}>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.footerLink}>
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.navSection}>
          <span className={styles.sectionTitle}>Services</span>
          <div className={styles.footerLinks}>
            {SERVICES.map((service) => (
              <Link
                key={service}
                href={`/${service.toLowerCase().replace(' ', '-')}`}
                className={styles.footerLink}
              >
                {service}
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.navSection}>
          <span className={styles.sectionTitle}>Contact</span>
          <div className={styles.footerLinks}>
            <a href="mailto:hello@vantorventures.com" className={styles.footerLink}>
              hello@vantorventures.com
            </a>
            <a href="tel:+15550000000" className={styles.footerLink}>
              +1 (555) 000-0000
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <p>&copy; {new Date().getFullYear()} Vantor Ventures. All rights reserved.</p>
        <div className={styles.legalLinks}>
          <Link href="/privacy" className={styles.footerLink}>Privacy Policy</Link>
          <Link href="/terms" className={styles.footerLink}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
