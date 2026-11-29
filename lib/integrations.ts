// Channels verified to have a public or partner integration path (researched Nov 2026).
// icon: path under /public, or null for a generic web icon.
export type Integration = { name: string; note: string; icon: string | null };

export const sources: Integration[] = [
  { name: 'Property Finder', note: 'Enterprise API', icon: '/logos/propertyfinder.png' },
  { name: 'Bayut', note: 'Leads API', icon: '/logos/bayut.jpg' },
  { name: 'dubizzle', note: 'Partner connector', icon: '/logos/dubizzle.jpg' },
  { name: 'Meta Lead Ads', note: 'Facebook & Instagram', icon: '/logos/meta.svg' },
  { name: 'Click-to-WhatsApp', note: 'Meta ads', icon: '/logos/whatsapp.svg' },
  { name: 'Google Ads', note: 'Lead forms', icon: '/logos/googleads.svg' },
  { name: 'TikTok', note: 'Lead ads', icon: '/logos/tiktok.svg' },
  { name: 'Your website', note: 'Forms & webhooks', icon: null },
];

export const destinations: Integration[] = [
  { name: 'Google Calendar', note: 'Calendar', icon: '/logos/googlecalendar.svg' },
  { name: 'Outlook', note: 'Calendar', icon: '/logos/outlook.jpg' },
  { name: 'Bitrix24', note: 'CRM', icon: '/logos/bitrix24.png' },
  { name: 'PropSpace', note: 'CRM', icon: '/logos/propspace.png' },
  { name: 'Salesforce', note: 'CRM', icon: '/logos/salesforce.svg' },
  { name: 'HubSpot', note: 'CRM', icon: '/logos/hubspot.svg' },
  { name: 'Zoho CRM', note: 'CRM', icon: '/logos/zoho.svg' },
];
