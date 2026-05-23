import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "../styles/globals.css";
import "../styles/animations.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "gsap/all";
import { OrganizationJsonLd } from "@/components/seo/StructuredData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Vantor Ventures",
    default: "Vantor Ventures | Premium Media Buying & Entertainment Ecosystem",
  },
  description:
    "Vantor Ventures delivers immersive media buying solutions across Audio, eCommerce, Mobile Apps, and Casino verticals with data-driven performance marketing.",
  openGraph: {
    type: "website",
    siteName: "Vantor Ventures",
    images: [{ url: "/images/og-default.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

import PageTransition from "@/components/layout/PageTransition";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body style={{ overflowX: "hidden" }}>
        <SmoothScroll>
          <OrganizationJsonLd />
          <Header />
          <PageTransition>
            <main style={{ minHeight: "100vh" }}>{children}</main>
          </PageTransition>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
