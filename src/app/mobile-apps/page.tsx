import { Metadata } from "next";
import VerticalHero from "@/components/verticals/VerticalHero";
import ProcessFlow from "@/components/verticals/ProcessFlow";
import FloatingDevice from "@/components/verticals/FloatingDevice";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/ui/StatCard";
import MetricRow from "@/components/ui/MetricRow";
import CaseStudyCard from "@/components/ui/CaseStudyCard";
import Button from "@/components/ui/Button";
import {
  BreadcrumbJsonLd,
  ServiceJsonLd,
} from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "Mobile App Marketing",
  description:
    "Drive app installs and engagement at scale. 15M+ installs driven with $0.42 average CPI and 67% day-7 retention.",
  openGraph: {
    title: "Mobile App Marketing | Vantor Ventures",
    description: "Drive app installs and engagement at scale.",
    images: [{ url: "/images/og-mobile.jpg" }],
  },
};

const STEPS = [
  {
    number: 1,
    title: "Audience Definition",
    description: "Surgical targeting of the ideal app user profile.",
  },
  {
    number: 2,
    title: "Creative Testing",
    description: "Rapid iteration of high-impact video and static ads.",
  },
  {
    number: 3,
    title: "Channel Mix",
    description: "Optimizing spend across Social, Search, and OEM networks.",
  },
  {
    number: 4,
    title: "Launch",
    description: "Coordinated burst to climb app store rankings.",
  },
  {
    number: 5,
    title: "Optimize CPI",
    description: "Reducing cost per install while maintaining quality.",
  },
  {
    number: 6,
    title: "Scale",
    description: "Aggressive expansion into new geos and demographics.",
  },
];

const STATS = [
  { value: "15M", label: "App Installs Driven", suffix: "" },
  { value: "0.42", label: "Average CPI", suffix: "$" },
  { value: "3.2", label: "ROAS on UA", suffix: "x" },
  { value: "67", label: "Day-7 Retention", suffix: "%" },
];

const METRICS = [
  { label: "CPI Efficiency", value: "45%", maxValue: 100 },
  { label: "User LTV", value: "3.1x", maxValue: 5 },
  { label: "Installs Growth", value: "210%", maxValue: 300 },
  { label: "Retention Rate", value: "67%", maxValue: 100 },
];

const STUDIES = [
  {
    title: "Fintech App Global Scale",
    client: "NeoBank",
    image:
      "https://via.placeholder.com/800x450/101b28/00e88f?text=Mobile+Study+1",
    category: "Mobile Apps",
    slug: "fintech-scale",
    metrics: [
      { label: "CPI", value: "$0.3 la la la lala" },
      { label: "Installs", value: "1.2M" },
    ],
  },
  {
    title: "Gaming App User Growth",
    client: "PixelPlay",
    image:
      "https://via.placeholder.com/800x450/101b28/00e88f?text=Mobile+Study+2",
    category: "Mobile Apps",
    slug: "gaming-growth",
    metrics: [
      { label: "Day-1 Ret", value: "42%" },
      { label: "LTV", value: "+25%" },
    ],
  },
];

export default function MobileAppsPage() {
  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          {
            name: "Mobile Apps",
            url: "https://vantorventures.com/mobile-apps",
          },
        ]}
      />
      <ServiceJsonLd
        name="Mobile App Marketing"
        description="Drive app installs and engagement at scale."
        url="https://vantorventures.com/mobile-apps"
      />
      <VerticalHero
        label="MOBILE APP MARKETING"
        headline="Downloads at Scale"
        description="From installs to in-app engagement, we drive mobile growth with precision targeting and creative optimization."
        accentColor="#00e88f"
        backgroundEffect={<FloatingDevice />}
      />

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="FULL MOBILE LIFECYCLE"
          title="From Install to Engagement"
          description="Growth isn't just about the first click. We optimize the entire user journey from store to loyal user."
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
            <span style={{ fontSize: "2rem" }}>🚀</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              User Acquisition
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Aggressive UA campaigns targeting high-LTV segments.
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
            <span style={{ fontSize: "2rem" }}>🔍</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              App Store Optimization
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Maximizing organic discoverability and conversion rates.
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
            <span style={{ fontSize: "2rem" }}>🎯</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Retargeting
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Bringing churned users back with personalized triggers.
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
              In-App Engagement
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Optimizing the in-app experience to increase retention.
            </p>
          </div>
        </div>
      </div>

      <ProcessFlow steps={STEPS} accentColor="#00e88f" />

      <div
        style={{
          padding: "var(--section-padding) var(--page-padding)",
          textAlign: "center",
        }}
      >
        <SectionHeading
          label="GROWTH METRICS"
          title="Performance at Scale"
          description="We deliver millions of installs with strict adherence to CPI and LTV targets."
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
          label="CONVERSION"
          title="The Installation Funnel"
          description="Precision tracking from the first ad impression to the final active user."
          align="center"
        />
        <div style={{ maxWidth: "800px", margin: "var(--space-lg) auto 0" }}>
          {METRICS.map((metric, i) => (
            <MetricRow key={i} metrics={[metric]} />
          ))}
        </div>
      </div>

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="PROVEN SUCCESS"
          title="Mobile Case Studies"
          description="Scaling some of the fastest growing apps on the market."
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
          title="Launch Your Growth"
          description="Let's scale your app globally."
          align="center"
        />
        <Button variant="primary" size="lg" href="/contact">
          Get Started →
        </Button>
      </div>
    </div>
  );
}
