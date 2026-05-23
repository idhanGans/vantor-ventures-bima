import { Metadata } from "next";
import VerticalHero from "@/components/verticals/VerticalHero";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowCard from "@/components/ui/GlowCard";
import CaseStudyCard from "@/components/ui/CaseStudyCard";
import Button from "@/components/ui/Button";
import styles from "@/components/homepage/OtherSection.module.css";
import {
  BreadcrumbJsonLd,
  ServiceJsonLd,
} from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "Extended Services",
  description:
    "Audience clipping, programmatic display, CTV, native advertising, and more. Modular performance marketing beyond the verticals.",
  openGraph: {
    title: "Extended Services | Vantor Ventures",
    description: "Modular performance marketing beyond the verticals.",
    images: [{ url: "/images/og-other.jpg" }],
  },
};

const SERVICES = [
  {
    title: "Audience Clipping",
    desc: "Precision isolation of high-intent user segments.",
    icon: "✂️",
    span: "tall",
  },
  {
    title: "Programmatic Display",
    desc: "Dynamic creative optimization across the open web.",
    icon: "🖼️",
    span: "short",
  },
  {
    title: "Connected TV",
    desc: "Bringing the precision of digital to the big screen.",
    icon: "📺",
    span: "short",
  },
  {
    title: "Native Advertising",
    desc: "Seamless integration into high-authority content feeds.",
    icon: "📝",
    span: "tall",
  },
  {
    title: "Influencer Campaigns",
    desc: "Strategic alignment with niche authority voices.",
    icon: "🌟",
    span: "short",
  },
  {
    title: "Affiliate Networks",
    desc: "Optimized partner ecosystems for diversified growth.",
    icon: "🤝",
    span: "short",
  },
];

const STUDIES = [
  {
    title: "Multi-Channel Clipping Study",
    client: "MediaCorp Global",
    image:
      "https://via.placeholder.com/800x450/101b28/a855f7?text=Other+Study+1",
    category: "Extended",
    slug: "clipping-study",
    metrics: [
      { label: "Precision", value: "+40%" },
      { label: "ROAS", value: "2.5x" },
    ],
  },
  {
    title: "CTV Performance Pilot",
    client: "StreamPlus",
    image:
      "https://via.placeholder.com/800x450/101b28/a855f7?text=Other+Study+2",
    category: "Extended",
    slug: "ctv-pilot",
    metrics: [
      { label: "VCR", value: "92%" },
      { label: "LTV", value: "+15%" },
    ],
  },
];

export default function OtherPage() {
  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          {
            name: "Extended Services",
            url: "https://vantorventures.com/other",
          },
        ]}
      />
      <ServiceJsonLd
        name="Extended Services"
        description="Audience clipping, programmatic display, CTV, native advertising, and more."
        url="https://vantorventures.com/other"
      />
      <VerticalHero
        label="EXTENDED SERVICES"
        headline="Beyond the Verticals"
        description="From audience clipping to niche market campaigns, our modular approach adapts to any performance marketing challenge."
        accentColor="#a855f7"
        backgroundEffect={<div style={{ fontSize: "5rem" }}>📡</div>}
      />

      <div className={styles.section}>
        <SectionHeading
          label="FLEXIBLE SOLUTIONS"
          title="Custom Growth Engines"
          description="Modular services designed to plug into your existing strategy or build a new one from scratch."
          align="center"
        />
        <div className={styles.masonry}>
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className={`${styles.masonryItem} ${service.span === "tall" ? styles.masonryItemTall : ""}`}
            >
              <GlowCard glowColor="#a855f7" style={{ height: "100%" }}>
                <span
                  style={{
                    fontSize: "2rem",
                    marginBottom: "12px",
                    display: "block",
                  }}
                >
                  {service.icon}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    marginBottom: "8px",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "var(--text-body-sm)",
                  }}
                >
                  {service.desc}
                </p>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "var(--section-padding) var(--page-padding)",
          textAlign: "center",
        }}
      >
        <SectionHeading
          label="AUDIENCE REACH"
          title="Precision Targeting"
          description="Our methodology for isolating high-value segments."
          align="center"
        />
        <div className={styles.ringsContainer}>
          <div className={`${styles.ring} ${styles.ring1}`} />
          <div className={`${styles.ring} ${styles.ring2}`} />
          <div className={`${styles.ring} ${styles.ring3}`} />
          <span
            className={styles.ringLabel}
            style={{ top: "50%", left: "60%" }}
          >
            Core Segment
          </span>
          <span
            className={styles.ringLabel}
            style={{ top: "30%", left: "20%" }}
          >
            Lookalike
          </span>
          <span
            className={styles.ringLabel}
            style={{ top: "70%", left: "40%" }}
          >
            Broad Reach
          </span>
        </div>
      </div>

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="PROVEN RESULTS"
          title="Extended Case Studies"
          description="Modular success across varied campaigns."
          align="center"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "var(--space-md)",
            marginTop: "var(--space-lg)",
          }}
        >
          {STUDIES.map((study, i) => (
            <CaseStudyCard key={i} {...study} />
          ))}
        </div>
      </div>

      <div
        style={{
          height: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "var(--space-md)",
          background: "var(--bg-secondary)",
        }}
      >
        <SectionHeading
          label="NEXT STEPS"
          title="Build Your Custom Campaign"
          description="Let's design your bespoke growth strategy."
          align="center"
        />
        <Button variant="primary" size="lg" href="/contact">
          Get Started →
        </Button>
      </div>
    </div>
  );
}
