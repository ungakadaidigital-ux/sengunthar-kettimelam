import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  // Production-ல் இதை உங்கள் உண்மையான டொமைனாக மாற்றவும்
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://senguntharkettimelam.com';

  return [
    { url: `${baseUrl}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/login`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/matches`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/horoscope`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/billing`, changeFrequency: 'monthly', priority: 0.6 },
  ];
}
