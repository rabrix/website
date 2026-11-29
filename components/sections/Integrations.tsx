import React from 'react';
import { Globe } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { IntegrationFlow } from '@/components/ui/IntegrationFlow';
import { sources, destinations, type Integration } from '@/lib/integrations';

const MobileGroup = ({ title, items }: { title: string; items: Integration[] }) => (
  <div>
    <p className="text-[15px] font-semibold text-ink">{title}</p>
    <ul className="mt-4 grid grid-cols-2 gap-2">
      {items.map((it) => (
        <li key={it.name} className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md p-0.5">
            {it.icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={it.icon} alt="" className="h-full w-full object-contain" />
            ) : (
              <Globe className="h-4 w-4 text-ink" aria-hidden />
            )}
          </span>
          <span className="truncate text-[13px] text-ink">{it.name}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const Integrations: React.FC = () => (
  <section id="integrations" className="scroll-mt-16 border-t border-line py-24 md:py-32">
    <Container>
      <SectionHeading
        eyebrow="Integrations"
        title="Plugs into where your leads already come from."
        lede="Connect your portals, ad accounts and website. Rabrix works every lead in WhatsApp and by phone, then books into your calendars and keeps your CRM up to date."
      />

      <div className="reveal mt-14 rounded-3xl bg-dune p-4 md:p-8">
        <div className="hidden md:block">
          <IntegrationFlow />
        </div>
        <div className="space-y-8 md:hidden">
          <MobileGroup title="Lead sources" items={sources} />
          <MobileGroup title="Calendars and CRMs" items={destinations} />
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-[13px] leading-relaxed text-mute">
        Property Finder and Bayut connect through your brokerage&apos;s own API access, dubizzle through a partner
        connector. Any CRM that accepts webhooks works too.
      </p>
    </Container>
  </section>
);
