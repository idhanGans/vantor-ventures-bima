"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import styles from "./ServicesSection.module.css";

const SERVICES = [
  {
    title: "Audio",
    description: "Immersive programmatic audio and podcast networks that capture attention.",
    icon: <span>🎵</span>,
    href: "/audio",
    accentColor: "#00d4ff",
  },
  {
    title: "eCommerce",
    description: "High-ROAS shopping campaigns optimized for conversion and scale.",
    icon: <span>🛒</span>,
    href: "/ecommerce",
    accentColor: "#ff6b35",
  },
  {
    title: "Mobile Apps",
    description: "Rapid user acquisition and engagement strategies for app growth.",
    icon: <span>📱</span>,
    href: "/mobile-apps",
    accentColor: "#00e88f",
  },
  {
    title: "Casinos",
    description: "Compliant, high-performance acquisition in regulated iGaming markets.",
    icon: <span>🎰</span>,
    href: "/casinos",
    accentColor: "#f0c040",
  },
  {
    title: "Other",
    description: "Specialized clipping and niche programmatic display solutions.",
    icon: <span>📡</span>,
    href: "/other",
    accentColor: "#a855f7",
  },
];

export default function ServicesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          label="OUR ECOSYSTEM"
          title="Five Verticals, One Vision"
          description="We've built a diversified media engine capable of dominating multiple high-growth entertainment verticals."
          align="center"
        />
        <div className={styles.servicesGrid}>
          {SERVICES.slice(0, 3).map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
        <div className={styles.bottomRow}>
          {SERVICES.slice(3).map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
