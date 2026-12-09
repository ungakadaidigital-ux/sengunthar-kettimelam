import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://senguntharkettimelam.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/profile', '/settings', '/interests', '/photos'], // தனிப்பட்ட பக்கங்களைத் தேடலில் காட்டக்கூடாது
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
