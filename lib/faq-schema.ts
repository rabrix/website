// Single source for the FAQ section and its FAQPage JSON-LD.
export const faqs = [
  {
    question: 'Which lead sources can Rabrix connect to?',
    answer:
      'Property Finder and Bayut (through your brokerage’s own API access), dubizzle (through a partner connector), Meta lead forms and click-to-WhatsApp ads on Facebook and Instagram, Google Ads lead forms, TikTok lead ads and your own website forms.',
  },
  {
    question: 'Which CRMs and calendars does it sync with?',
    answer:
      'Bitrix24, PropSpace, Salesforce, HubSpot and Zoho CRM, plus any CRM that accepts webhooks. Meetings are booked into Google Calendar or Outlook.',
  },
  {
    question: 'How many times does it follow up?',
    answer:
      'At least 7 to 9 times per lead across WhatsApp and calls, unless the lead says no. WhatsApp replies go out 24/7; calls are made between 9am and 6pm. A clear no stops the sequence immediately.',
  },
  {
    question: 'What if a lead says "call me next year"?',
    answer:
      'Rabrix records the date, whether it is after Eid, at Christmas or on their birthday, and reaches out again on that date with the full conversation history, even if it is a year away.',
  },
  {
    question: 'What does my agent get before a viewing?',
    answer:
      'A brief with what the buyer is looking for, budget, finance (cash or mortgage), timeline, pain points and any extra opportunity, plus a summary and the full chat and call transcript.',
  },
  {
    question: 'Which languages does it speak?',
    answer:
      'Arabic, English, Hindi, Hinglish, Urdu, Russian and more. It replies in the language the buyer writes in, on WhatsApp and on calls. Briefs come in English by default, and you can set your team’s language in the app.',
  },
  {
    question: 'How is it different from a WhatsApp chatbot or an AI calling tool?',
    answer:
      'Those tools each do one part: a chatbot answers but never calls, a calling tool calls but forgets the chat, and you build and maintain the flows yourself. Rabrix runs chat, calls, follow-up and booking as one system with one memory per lead, set up for real estate and run for you.',
  },
  {
    question: 'What happens to a lead when the agent leaves?',
    answer:
      "Nothing is lost. Every chat, call, brief and follow-up date lives in your brokerage's workspace, not on the agent's phone, so you can hand the lead to another agent with full context.",
  },
  {
    question: 'How do I add my team?',
    answer:
      'Your brokerage gets its own workspace. Invite agents as members, and each one gets their own leads, calendar and briefs, while you see everything across the team.',
  },
  {
    question: 'Which plan should I choose?',
    answer:
      'Pay as you go at AED 20 per lead is the easiest way to start. Once you are working more than 100 leads a month, the Team plan at AED 2,000 per month costs less. Prices exclude 5% VAT.',
  },
  {
    question: 'Who owns the leads and conversations?',
    answer: 'Your brokerage does. Leads come from your ad accounts and listings, and you keep everything if you stop using Rabrix.',
  },
];

export const generateFAQSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});
