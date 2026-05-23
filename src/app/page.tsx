<<<<<<< Updated upstream
import Image from "next/image";
import styles from "./page.module.css";
=======
import HeroSection from "@/components/homepage/HeroSection";
import PositioningSection from "@/components/homepage/PositioningSection";
import StatsSection from "@/components/homepage/StatsSection";
import ServicesSection from "@/components/homepage/ServicesSection";
import FeaturedMetricsSection from "@/components/homepage/FeaturedMetricsSection";
import CaseStudySection from "@/components/homepage/CaseStudySection";
import CTASection from "@/components/homepage/CTASection";
import { getMetrics, getCaseStudies } from "@/lib/wordpress";
import { BreadcrumbJsonLd } from "@/components/seo/StructuredData";

export const revalidate = 60;

interface HomepageMetric {
  label: string;
  value: string;
  suffix?: string;
}

interface HomepageCaseStudy {
  title: string;
  client: string;
  image: string;
  category: string;
  slug: string;
  metrics: { label: string; value: string }[];
}

const FALLBACK_METRICS = [
  { label: "Monthly Impressions", value: "250M", suffix: "+" },
  { label: "Campaigns Delivered", value: "12K", suffix: "+" },
  { label: "Client Retention Rate", value: "98", suffix: "%" },
  { label: "Markets Reached", value: "45", suffix: "+" },
  { label: "Average ROAS", value: "3.2", suffix: "x" },
  { label: "Media Spend Managed", value: "180M", suffix: "$" },
] satisfies HomepageMetric[];

const FALLBACK_STUDIES = [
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
    title: "eCommerce — Fashion Brand ROAS Boost",
    client: "Luxe Apparel",
    image: "https://via.placeholder.com/800x450/101b28/ff6b35?text=Eco+Study+1",
    category: "eCommerce",
    slug: "fashion-roas",
    metrics: [
      { label: "ROAS", value: "4.8x" },
      { label: "Revenue", value: "+127%" },
    ],
  },
] satisfies HomepageCaseStudy[];

export default async function HomePage() {
  let metrics: HomepageMetric[] = FALLBACK_METRICS;
  let studies: HomepageCaseStudy[] = FALLBACK_STUDIES;

  try {
    const [fetchedMetrics, fetchedStudies] = await Promise.all([
      getMetrics("homepage"),
      getCaseStudies(),
    ]);
    metrics = fetchedMetrics;
    studies = fetchedStudies.map((study) => ({
      title: study.title,
      client: study.clientName || "",
      image:
        study.featuredImage?.sourceUrl || "https://via.placeholder.com/800x450",
      category: study.category || "",
      slug: study.slug,
      metrics: (study.metrics || []).map((metric) => ({
        label: metric.label,
        value: metric.value,
      })),
    }));
  } catch {
    console.error("Using fallback data for homepage");
  }
>>>>>>> Stashed changes

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>To get started, edit the page.tsx file.</h1>
          <p>
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
