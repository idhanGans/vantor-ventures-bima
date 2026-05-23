export interface WPImage {
  sourceUrl: string;
  altText: string;
  mediaDetails: {
    width: number;
    height: number;
  };
}

export interface WPMetric {
  label: string;
  value: string;
  suffix: string;
  icon?: string;
  pageAssignment: string; // "homepage" | "audio" | "ecommerce" etc.
}

export interface WPCaseStudy {
  id: string;
  title: string;
  slug: string;
  featuredImage: WPImage;
  clientName: string;
  category: "audio" | "ecommerce" | "mobile-apps" | "casinos" | "other";
  description: string;
  results: string;
  metrics: WPMetric[];
}

export interface WPTeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: WPImage;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface WPService {
  id: string;
  title: string;
  description: string;
  icon: string;
  verticalPage: string;
  accentColor: string;
}

export interface WPGlobalSettings {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    linkedin: string;
    twitter: string;
    instagram: string;
  };
}

export interface WPSection {
  type: string;
  heading: string;
  content: string;
  items: any[];
}

export interface WPPageContent {
  title: string;
  heroHeadline: string;
  heroDescription: string;
  heroLabel: string;
  sections: WPSection[];
}
