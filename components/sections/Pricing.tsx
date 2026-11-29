import React from 'react';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button, demoUrl } from '@/components/ui/Button';

const included = [
  'WhatsApp qualification as your agent’s assistant',
  'Natural-voice calls when chat goes quiet',
  '7–9 follow-ups per lead, stops at a clear no',
  'Callbacks on the date the lead asks for',
  'Meetings booked on agents’ calendars',
  'Lead brief, summary and full transcript',
];

const plans = [
  {
    name: 'Pay as you go',
    price: 'AED 20',
    unit: 'per lead',
    note: 'The easy way to start. No commitment, you only pay for the leads Rabrix works.',
    cta: 'Start with pay as you go',
    featured: false,
  },
  {
    name: 'Team',
    price: 'AED 2,000',
    unit: 'per month',
    note: 'One flat price for teams with steady lead flow, and the better deal once you pass 100 leads a month.',
    cta: 'Book a demo',
    featured: true,
  },
];

export const Pricing: React.FC = () => (
  <section id="pricing" className="scroll-mt-16 border-t border-line py-24 md:py-32">
    <Container>
      <SectionHeading
        eyebrow="Pricing"
        align="center"
        title="Simple pricing. Nothing to work out."
        lede="Both plans include everything Rabrix does. Not sure which suits your lead flow? We'll look at your numbers with you on the demo and recommend one."
      />
      <div className="reveal mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col rounded-lg bg-white p-7 text-ink md:p-8 ${p.featured ? 'border-2 border-accent/40 shadow-[0_24px_48px_-24px_rgba(6,182,212,0.35)]' : 'border border-line'}`}
          >
            <p className={`text-[15px] font-semibold ${p.featured ? 'text-accent-ink' : 'text-ink'}`}>
              {p.name}
            </p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-[48px] font-normal leading-none tracking-[-0.045em]">{p.price}</span>
              <span className="text-[15px] text-mute">{p.unit}</span>
            </p>
            <p className="mb-10 mt-4 text-[15px] leading-relaxed text-ink-2">{p.note}</p>
            <Button href={demoUrl} variant={p.featured ? 'primary' : 'secondary'} className="mt-auto w-full">
              {p.cta}
            </Button>
          </div>
        ))}
      </div>
      <div className="reveal mx-auto mt-12 max-w-4xl">
        <p className="text-[15px] font-semibold text-ink">Both plans include</p>
        <ul className="mt-5 grid gap-x-8 gap-y-3 text-[15px] sm:grid-cols-2">
          {included.map((f) => (
            <li key={f} className="flex gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-accent-ink" aria-hidden />
              <span className="text-ink-2">{f}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[13px] text-mute">Prices in UAE dirhams, excluding 5% VAT. No long-term contract.</p>
      </div>
    </Container>
  </section>
);
