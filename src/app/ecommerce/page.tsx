import { Metadata } from "next";
import VerticalHero from "@/components/verticals/VerticalHero";
import ProcessFlow from "@/components/verticals/ProcessFlow";
import SectionHeading from "@/components/ui/SectionHeading";
import MetricRow from "@/components/ui/MetricRow";
import CaseStudyCard from "@/components/ui/CaseStudyCard";
import Button from "@/components/ui/Button";
import {
  BreadcrumbJsonLd,
  ServiceJsonLd,
} from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "eCommerce Performance Marketing",
  description:
    "Data-driven eCommerce campaigns delivering 4.8x ROAS. Social commerce, search, marketplace, and retargeting at scale.",
  openGraph: {
    title: "eCommerce Performance | Vantor Ventures",
    description: "Data-driven eCommerce campaigns delivering 4.8x ROAS.",
    images: [{ url: "/images/og-ecommerce.jpg" }],
  },
};

const STEPS = [
  {
    number: 1,
    title: "Market Research",
    description: "Identifying high-growth gaps in your niche.",
  },
  {
    number: 2,
    title: "Creative Production",
    description: "Designing high-converting visual assets.",
  },
  {
    number: 3,
    title: "A/B Testing",
    description: "Rigorous testing of hooks, offers, and landing pages.",
  },
  {
    number: 4,
    title: "Launch & Scale",
    description: "Aggressive scaling of winning creative sets.",
  },
  {
    number: 5,
    title: "Optimize",
    description: "Reducing CPA through deep funnel analysis.",
  },
  {
    number: 6,
    title: "Report",
    description: "Full-funnel transparency on ROAS and growth.",
  },
];

const METRICS = [
  { label: "ROAS", value: "4.8x", maxValue: 5 },
  { label: "Revenue Growth", value: "127%", maxValue: 200 },
  { label: "CPA Reduction", value: "34%", maxValue: 100 },
  { label: "Conversion Rate", value: "12.8%", maxValue: 20 },
];

const STUDIES = [
  {
    title: "Fashion Brand ROAS Boost",
    client: "Luxe Apparel",
    image: "https://via.placeholder.com/800x450/101b28/ff6b35?text=Eco+Study+1",
    category: "eCommerce",
    slug: "fashion-roas",
    metrics: [
      { label: "ROAS", value: "4.8x" },
      { label: "Revenue", value: "+127%" },
    ],
  },
  {
    title: "Electronics Scale-Up",
    client: "TechGear",
    image: "https://via.placeholder.com/800x450/101b28/ff6b35?text=Eco+Study+2",
    category: "eCommerce",
    slug: "electronics-scale",
    metrics: [
      { label: "CPA", value: "-30%" },
      { label: "Sales", value: "+200%" },
    ],
  },
];

export default function EcommercePage() {
  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          { name: "eCommerce", url: "https://vantorventures.com/ecommerce" },
        ]}
      />
      <ServiceJsonLd
        name="eCommerce Performance"
        description="Data-driven eCommerce campaigns delivering 4.8x ROAS."
        url="https://vantorventures.com/ecommerce"
      />
      <VerticalHero
        label="ECOMMERCE PERFORMANCE"
        headline="Fuel Your Sales Engine"
        description="We turn ad spend into revenue. Data-driven eCommerce campaigns across every major platform, optimized for ROAS."
        accentColor="#ff6b35"
        backgroundEffect={
          <div style={{ display: "flex", gap: "20px", position: "relative" }}>
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  width: "100px",
                  height: "150px",
                  background: "var(--bg-card)",
                  borderRadius: "12px",
                  border: "1px solid var(--border-subtle)",
                  transform: `rotate(${Math.random() * 20 - 10}deg) translateY(${Math.random() * 100 - 50}px)`,
                  opacity: 0.4,
                  animation: `float ${5 + i}s infinite ease-in-out`,
                }}
              />
            ))}
          </div>
        }
      />

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="FULL-FUNNEL ECOMMERCE"
          title="From Impression to Order"
          description="Our approach integrates the entire customer journey, ensuring no lead is left behind."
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
            <span style={{ fontSize: "2rem" }}>🛍️</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Social Commerce
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Harnessing the power of TikTok and Instagram shops for direct
              sales.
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
              Search & Shopping
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Dominating high-intent search queries with optimized product
              feeds.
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
            <span style={{ fontSize: "2rem" }}>📦</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Marketplace Ads
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Scaling visibility on Amazon, Walmart, and other major
              marketplaces.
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
            <span style={{ fontSize: "2rem" }}>🔄</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Retargeting
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Strategic multi-channel retargeting to recover abandoned carts.
            </p>
          </div>
        </div>
      </div>

      <ProcessFlow steps={STEPS} accentColor="#ff6b35" />

      <div
        style={{
          padding: "var(--section-padding) var(--page-padding)",
          textAlign: "center",
        }}
      >
        <SectionHeading
          label="PERFORMANCE"
          title="Driving Exponential Growth"
          description="Real-world metrics from our eCommerce ecosystem."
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
          label="PROVEN RESULTS"
          title="eCommerce Case Studies"
          description="See how we've scaled brands using data-driven growth."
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
          title="Scale Your Revenue"
          description="Let's build your growth engine."
          align="center"
        />
        <Button variant="primary" size="lg" href="/contact">
          Start a Project →
        </Button>
      </div>
    </div>
  );
}
