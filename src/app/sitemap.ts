import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://vantorventures.com', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://vantorventures.com/audio', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://vantorventures.com/ecommerce', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://vantorventures.com/mobile-apps', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://vantorventures.com/casinos', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://vantorventures.com/other', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://vantorventures.com/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://vantorventures.com/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ];
}
