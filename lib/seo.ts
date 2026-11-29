import { Metadata } from 'next';

export const defaultMetadata: Metadata = {
  title: {
    default: 'Rabrix · AI lead conversion for Dubai real estate teams',
    template: '%s | Rabrix',
  },
  description: 'Rabrix answers every Property Finder, Bayut and Meta lead on WhatsApp, qualifies it by chat and AI voice call, follows up 7–9 times and books meetings on your agents\' calendars. From AED 20 per lead.',
  keywords: [
    'Dubai real estate leads',
    'Property Finder leads',
    'Bayut leads',
    'WhatsApp lead qualification',
    'AI voice calling',
    'real estate CRM UAE',
    'brokerage lead management',
  ],
  authors: [{ name: 'Rabrix' }],
  creator: 'Rabrix',
  publisher: 'Rabrix',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://rabrix.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: '/',
    siteName: 'Rabrix',
    title: 'Rabrix · AI lead conversion for Dubai real estate teams',
    description: 'Every lead answered, chased and booked. AI lead conversion for Dubai real estate teams.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Rabrix',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rabrix · AI lead conversion for Dubai real estate teams',
    description: 'Every lead answered, chased and booked. AI lead conversion for Dubai real estate teams.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const generateStructuredData = () => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Rabrix',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://rabrix.com',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://rabrix.com'}/logos/rabrix-logo.png`,
    description: 'AI lead conversion platform for Dubai real estate brokerages',
    sameAs: [],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Real estate lead qualification and meeting booking software',
    provider: {
      '@type': 'Organization',
      name: 'Rabrix',
    },
    areaServed: { '@type': 'City', name: 'Dubai' },
    description: 'WhatsApp qualification, AI voice calls, follow-ups and calendar booking for real estate leads in Dubai',
  };

  return {
    organization: organizationSchema,
    service: serviceSchema,
  };
};

