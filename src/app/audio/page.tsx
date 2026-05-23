import { Metadata } from "next";
import VerticalHero from "@/components/verticals/VerticalHero";
import ProcessFlow from "@/components/verticals/ProcessFlow";
import WaveformAnimation from "@/components/verticals/WaveformAnimation";
import {
  BreadcrumbJsonLd,
  ServiceJsonLd,
} from "@/components/seo/StructuredData";
import StatCard from "@/components/ui/StatCard";
import CaseStudyCard from "@/components/ui/CaseStudyCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Audio Advertising",
  description:
    "Programmatic audio, podcast sponsorship, and streaming campaigns that drive measurable results. 2.1M+ daily audio impressions delivered.",
  openGraph: {
    title: "Audio Advertising | Vantor Ventures",
    description:
      "Programmatic audio, podcast sponsorship, and streaming campaigns that drive measurable results.",
    images: [{ url: "/images/og-audio.jpg" }],
  },
};

const STEPS = [
  {
    number: 1,
    title: "Audience Analysis",
    description: "Mapping the sonic landscape of your target demographic.",
  },
  {
    number: 2,
    title: "Creative Strategy",
    description: "Designing auditory experiences that command attention.",
  },
  {
    number: 3,
    title: "Platform Selection",
    description: "Deploying across the highest-converting audio networks.",
  },
  {
    number: 4,
    title: "Campaign Launch",
    description: "Surgical execution across streaming and podcast platforms.",
  },
  {
    number: 5,
    title: "Optimization",
    description: "Real-time frequency and reach tuning for maximum ROI.",
  },
  {
    number: 6,
    title: "Reporting",
    description: "Deep-dive analysis into listener behavior and conversion.",
  },
];

const STATS = [
  { value: "2.1M", label: "Daily Audio Impressions", suffix: "" },
  { value: "340", label: "Average Reach Increase", suffix: "%" },
  { value: "0.03", label: "Cost Per Listen", suffix: "$" },
  { value: "89", label: "Completion Rate", suffix: "%" },
];

const STUDIES = [
  {
    title: "Audio Campaign — Streaming Platform Launch",
    client: "SoundStream Global",
    image:
      "https://via.placeholder.com/800x450/101b28/00d4ff?text=Audio+Study+1",
    category: "Audio",
    slug: "audio-launch-1",
    metrics: [
      { label: "Reach", value: "+340%" },
      { label: "Impressions", value: "2.1M" },
    ],
  },
  {
    title: "Podcast Network Blitz",
    client: "Echo Media",
    image:
      "https://via.placeholder.com/800x450/101b28/00d4ff?text=Audio+Study+2",
    category: "Audio",
    slug: "podcast-blitz",
    metrics: [
      { label: "CPA", value: "-15%" },
      { label: "Engagement", value: "+22%" },
    ],
  },
];

export default function AudioPage() {
  return (
    <div
      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://vantorventures.com" },
          { name: "Audio", url: "https://vantorventures.com/audio" },
        ]}
      />
      <ServiceJsonLd
        name="Audio Advertising"
        description="Programmatic audio, podcast sponsorship, and streaming campaigns that drive measurable results."
        url="https://vantorventures.com/audio"
      />
      <VerticalHero
        label="AUDIO ADVERTISING"
        headline="Sound That Converts"
        description="From streaming platforms to podcasts, we engineer audio campaigns that resonate with audiences and drive measurable results."
        accentColor="#00d4ff"
        backgroundEffect={<WaveformAnimation />}
      />

      <div style={{ padding: "var(--section-padding) var(--page-padding)" }}>
        <SectionHeading
          label="HOW WE AMPLIFY YOUR BRAND"
          title="High-Fidelity Reach"
          description="We don't just buy airtime; we engineer attention."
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
            <span style={{ fontSize: "2rem" }}>🎧</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Programmatic Audio
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Automated, data-driven placement across the global audio web.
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
            <span style={{ fontSize: "2rem" }}>🎙️</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Podcast Sponsorship
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Native integration with the most trusted voices in your niche.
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
            <span style={{ fontSize: "2rem" }}>📈</span>
            <h3 style={{ fontFamily: "var(--font-heading)", margin: "12px 0" }}>
              Streaming Campaigns
            </h3>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "var(--text-body-sm)",
              }}
            >
              Hyper-targeted reach on the world&apos;s largest music platforms.
            </p>
          </div>
        </div>
      </div>

      <ProcessFlow steps={STEPS} accentColor="#00d4ff" />

      <div
        style={{
          padding: "var(--section-padding) var(--page-padding)",
          textAlign: "center",
        }}
      >
        <SectionHeading
          label="SENSORY IMPACT"
          title="The Results"
          description="Our audio campaigns outperform industry benchmarks across every key metric."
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
          title="Audio Case Studies"
          description="See how we've scaled brands through the power of sound."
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
          title="Ready to Be Heard?"
          description="Let's engineer your sonic identity."
          align="center"
        />
        <Button variant="primary" size="lg" href="/contact">
          Get Started →
        </Button>
      </div>
    </div>
  );
}
