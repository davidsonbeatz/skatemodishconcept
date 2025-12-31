
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Robots.txt',
  description: 'Robots.txt for Skate Modish Concept',
};

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://skatemodishconcept.com/sitemap.xml',
  };
}
