import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/animations.css";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import { OrganizationJsonLd } from "@/components/seo/StructuredData";
import "gsap/all";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vantor Ventures | Premium Media Buying & Entertainment Ecosystem",
  description:
    "Vantor Ventures delivers immersive media buying solutions across Audio, eCommerce, Mobile Apps, and Casino verticals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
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
