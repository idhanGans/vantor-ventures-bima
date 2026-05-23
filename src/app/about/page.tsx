import { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "@/components/about/About.module.css";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind Vantor Ventures. A full-spectrum media buying powerhouse operating across 45+ markets and 5 continents.",
  openGraph: {
    title: "About Vantor Ventures",
    description:
      "Meet the team behind the world's most precise media buying ecosystem.",
    images: [{ url: "/images/og-about.jpg" }],
  },
};

const TEAM = [
  { name: "Alexander Thorne", role: "CEO & Founder" },
  { name: "Elena Rodriguez", role: "Head of Growth" },
  { name: "Marcus Chen", role: "Performance Director" },
  { name: "Sarah Jenkins", role: "Audio Specialist" },
  { name: "David Kim", role: "Data Architect" },
  { name: "Maya Patel", role: "iGaming Strategist" },
];

const PILLARS = [
  {
    icon: "🎯",
    title: "Surgical Precision",
    desc: "We eliminate waste in media spend through extreme targeting.",
  },
  {
    icon: "⚡",
    title: "Rapid Execution",
    desc: "Iterating at the speed of digital to capture market shifts.",
  },
  {
    icon: "💎",
    title: "Premium Standards",
    desc: "Maintaining the highest aesthetic and ethical standards in ad-tech.",
  },
];

export default function AboutPage() {
  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          { name: "About", url: "https://vantorventures.com/about" },
        ]}
      />
      <div className={styles.section}>
        <div className={styles.execContainer}>
          <div className={styles.photoPlaceholder} data-animate="fade-in" />
          <div className={styles.bio}>
            <SectionHeading
              label="LEADERSHIP"
              title="Driven by Performance, Guided by Vision"
              description="Vantor Ventures was founded on the belief that media buying is an art of precision. We bridge the gap between massive reach and actual conversion."
            />
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body)",
                lineHeight: "1.7",
              }}
            >
              With over a decade of experience in the high-stakes worlds of
              entertainment and iGaming, we&apos;ve built an ecosystem that
              doesn&apos;t just deliver impressions—it delivers growth. Our team
              operates at the intersection of data science and creative
              spectacle.
            </p>
          </div>
        </div>

        <div className={styles.teamGrid}>
          {TEAM.map((m, i) => (
            <div
              key={i}
              className={styles.memberCard}
              data-animate="fade-up"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.photoCircle} />
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "var(--text-h3)",
                }}
              >
                {m.name}
              </h3>
              <span
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "var(--text-body-sm)",
                }}
              >
                {m.role}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.pillars}>
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className={styles.pillar}
              data-animate="fade-up"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span style={{ fontSize: "2rem" }}>{p.icon}</span>
              <h3
                style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "var(--text-body-sm)",
                }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className={styles.scale}>
          <div className={styles.scaleItem}>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-h2)",
                color: "var(--accent-primary)",
              }}
            >
              5
            </h2>
            <span
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Continents
            </span>
          </div>
          <div className={styles.scaleItem}>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-h2)",
                color: "var(--accent-primary)",
              }}
            >
              45+
            </h2>
            <span
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Markets
            </span>
          </div>
          <div className={styles.scaleItem}>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "var(--text-h2)",
                color: "var(--accent-primary)",
              }}
            >
              200+
            </h2>
            <span
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Partners
            </span>
          </div>
        </div>

        <div className={styles.partners}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className={styles.partnerLogo} />
          ))}
        </div>
      </div>
    </div>
  );
}
