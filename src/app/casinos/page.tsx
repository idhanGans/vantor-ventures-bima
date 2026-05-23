import { Metadata } from "next";
import VerticalHero from "@/components/verticals/VerticalHero";
import ProcessFlow from "@/components/verticals/ProcessFlow";
import GeoMap from "@/components/verticals/GeoMap";
import StatCard from "@/components/ui/StatCard";
import CaseStudyCard from "@/components/ui/CaseStudyCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import {
  BreadcrumbJsonLd,
  ServiceJsonLd,
} from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "Casino & iGaming Marketing",
  description:
    "Compliant, high-performance casino campaigns across 45+ regulated markets. $42M monthly spend managed with 99.2% compliance.",
  openGraph: {
    title: "Casino & iGaming | Vantor Ventures",
    description:
      "Compliant, high-performance casino campaigns across 45+ regulated markets.",
    images: [{ url: "/images/og-casinos.jpg" }],
  },
};

const STEPS = [
  {
    number: 1,
    title: "Market & Compliance Review",
    description:
      "Deep dive into regional gambling laws and license requirements.",
  },
  {
    number: 2,
    title: "Audience Segmentation",
    description: "Identifying high-value players across target demographics.",
  },
  {
    number: 3,
    title: "Geo-Targeting Setup",
    description:
      "Surgical precision in regional delivery to ensure total compliance.",
  },
  {
    number: 4,
    title: "Creative Localization",
    description: "Culturally resonant assets for diverse global markets.",
  },
  {
    number: 5,
    title: "Launch",
    description: "Controlled rollout with real-time monitoring of acquisition.",
  },
  {
    number: 6,
    title: "Performance Tracking",
    description: "CPA and LTV analysis for long-term sustainability.",
  },
];

const STATS = [
  { value: "45", label: "Regulated Markets", suffix: "+" },
  { value: "42M", label: "Monthly Casino Spend", suffix: "$" },
  { value: "2.8", label: "Player LTV Multiplier", suffix: "x" },
  { value: "99.2", label: "Compliance Rate", suffix: "%" },
];

const STUDIES = [
  {
    title: "European Market Expansion",
    client: "Elite Casino Group",
    image:
      "https://via.placeholder.com/800x450/101b28/f0c040?text=Casino+Study+1",
    category: "Casinos",
    slug: "euro-expansion",
    metrics: [
      { label: "CPA", value: "-22%" },
      { label: "LTV", value: "+18%" },
    ],
  },
  {
    title: "LATAM iGaming Blitz",
    client: "Sol Slots",
    image:
      "https://via.placeholder.com/800x450/101b28/f0c040?text=Casino+Study+2",
    category: "Casinos",
    slug: "latam-blitz",
    metrics: [
      { label: "Volume", value: "+400%" },
      { label: "Conversion", value: "+12%" },
    ],
  },
];

export default function CasinosPage() {
  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          { name: "Casinos", url: "https://vantorventures.com/casinos" },
        ]}
      />
      <ServiceJsonLd
        name="Casino & iGaming Marketing"
        description="Compliant, high-performance casino campaigns across 45+ regulated markets."
        url="https://vantorventures.com/casinos"
      />
      <VerticalHero
        label="CASINO & iGAMING"
        headline="High Stakes, Higher Returns"
        description="Navigate regulated markets with precision. We deliver compliant, high-performance casino and iGaming campaigns globally."
        accentColor="#f0c040"
        backgroundEffect={<GeoMap />}
      />

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="HOW WE PLAY TO WIN"
          title="The Compliance Engine"
          description="In a world of strict regulations, our precision is your biggest advantage."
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
          <div
            style={{
              padding: "var(--space-md)",
              background: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <span style={{ fontSize: "2rem" }}>⚖️</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Regulatory Mastery
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Complete adherence to regional laws, ensuring zero-risk scaling.
            </p>
          </div>
          <div
            style={{
              padding: "var(--space-md)",
              background: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <span style={{ fontSize: "2rem" }}>📍</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Geo-Surgicality
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Precision targeting to avoid grey-market bleed and optimize spend.
            </p>
          </div>
          <div
            style={{
              padding: "var(--space-md)",
              background: "var(--bg-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <span style={{ fontSize: "2rem" }}>💎</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              High-Value Acquisition
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Attracting a a-class player base with premium creative sets.
            </p>
          </div>
        </div>
      </div>

      <ProcessFlow steps={STEPS} accentColor="#f0c040" />

      <div
        style={{
          padding: "var(--section-padding) var(--page-padding)",
          textAlign: "center",
        }}
      >
        <SectionHeading
          label="GLOBAL REACH"
          title="The Numbers"
          description="Our footprint in the global iGaming ecosystem."
          align="center"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-md)",
            marginTop: "var(--space-lg)",
          }}
        >
          {STATS.map((stat, i) => (
            <StatCard
              key={i}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="PROVEN SUCCESS"
          title="Casino Case Studies"
          description="Scaling luxury gambling brands in the toughest markets."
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
          title="Enter the Arena"
          description="Let's build your high-stakes growth strategy."
          align="center"
        />
        <Button variant="primary" size="lg" href="/contact">
          Get Started →
        </Button>
      </div>
    </div>
  );
}
