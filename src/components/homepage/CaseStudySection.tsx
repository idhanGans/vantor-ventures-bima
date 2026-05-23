"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import CaseStudyCard from "@/components/ui/CaseStudyCard";
import styles from "./CaseStudySection.module.css";

const STUDIES = [
  {
    title: "Audio Campaign — Streaming Platform Launch",
    client: "Global Sound Stream",
    image: "https://via.placeholder.com/800x450/101b28/00d4ff?text=Audio+Case+Study",
    category: "Audio",
    slug: "audio-streaming-launch",
    metrics: [
      { label: "Reach", value: "+340%" },
      { label: "Impressions", value: "2.1M" },
      { label: "CPV", value: "$0.03" },
    ],
  },
  {
    title: "eCommerce — Fashion Brand ROAS Boost",
    client: "Luxe Apparel",
    image: "https://via.placeholder.com/800x450/101b28/ff6b35?text=eCommerce+Case+Study",
    category: "eCommerce",
    slug: "fashion-roas-boost",
    metrics: [
      { label: "ROAS", value: "4.8x" },
      { label: "Revenue", value: "+127%" },
      { label: "CPA", value: "62% Lower" },
    ],
  },
];

export default function CaseStudySection({ studies = [] }: { studies?: any[] }) {
  const data = studies.length > 0 ? studies : STUDIES;
  return (
    <section className={styles.section}>
      <SectionHeading
        label="PROVEN RESULTS"
        title="Case Studies"
        description="Real-world evidence of how our strategic approach translates into exponential growth for our partners."
        align="center"
      />
      <div className={styles.caseGrid}>
        {data.map((study, i) => (
          <CaseStudyCard key={i} {...study} />
        ))}
      </div>
    </section>
  );
}
