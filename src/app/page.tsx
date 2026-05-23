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

const FALLBACK_METRICS = [
  { label: "Monthly Impressions", value: "250M", suffix: "+" },
  { label: "Campaigns Delivered", value: "12K", suffix: "+" },
  { label: "Client Retention Rate", value: "98", suffix: "%" },
  { label: "Markets Reached", value: "45", suffix: "+" },
  { label: "Average ROAS", value: "3.2", suffix: "x" },
  { label: "Media Spend Managed", value: "180M", suffix: "$" },
];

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
];

export default async function HomePage() {
  let metrics = FALLBACK_METRICS;
  let studies = FALLBACK_STUDIES;

  try {
    const [fetchedMetrics, fetchedStudies] = await Promise.all([
      getMetrics("homepage"),
      getCaseStudies(),
    ]);
    metrics = fetchedMetrics;
    studies = fetchedStudies.map((s: any) => ({
      title: s.title,
      client: s.clientName || s.caseStudyFields?.clientName || "",
      image: s.featuredImage?.sourceUrl || s.featuredImage?.node?.sourceUrl || "https://via.placeholder.com/800x450",
      category: s.category || s.caseStudyFields?.category || "",
      slug: s.slug,
      metrics: s.metrics || s.caseStudyFields?.metrics || [],
    }));
  } catch (e) {
    console.error("Using fallback data for homepage");
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: "Home", url: "https://vantorventures.com" }]}
      />
      <HeroSection />
      <PositioningSection />
      <StatsSection metrics={metrics} />
      <ServicesSection />
      <FeaturedMetricsSection metrics={metrics} />
      <CaseStudySection studies={studies} />
      <CTASection />
    </>
  );
}
