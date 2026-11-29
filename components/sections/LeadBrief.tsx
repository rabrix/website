import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const facts = [
  ['Looking for', '2–3 bed, ready, sea view'],
  ['Community', 'Dubai Marina or JBR'],
  ['Buyer', 'End-user, family of four'],
  ['Budget', 'AED 2.6M – 3.0M'],
  ['Finance', 'Mortgage, pre-approved to 3.0M'],
  ['Move-in', 'By March, lease ends Feb'],
  ['Language', 'Arabic in chat, English on call'],
  ['Also', 'Owns a studio in JVC, may sell'],
];

const transcript: [string, string][] = [
  ['Ahmed', 'مرحبا، هل شقة الغرفتين في مارينا جيت لا تزال متاحة؟'],
  ['Rabrix', 'أهلاً أحمد، نعم متاحة! هل هي للسكن أم للاستثمار؟'],
  ['Ahmed', 'Sorry, busy week. Service charges there are high, no?'],
  ['Rabrix', "They're in line with the rest of the Marina, and this one has the full sea view you asked for. Saturday at 11 to see it?"],
];

const team = [
  ['Invite your agents', 'Each agent joins as a member with their own calendar, leads and briefs.'],
  ['One workspace per brokerage', 'Every lead, chat, call and viewing across the team in one place.'],
  ['History stays with you', 'When an agent moves on, every chat, call and brief stays in your workspace.'],
];

export const LeadBrief: React.FC = () => (
  <section className="border-t border-line bg-sand py-24 md:py-32">
    <Container>
      <SectionHeading
        eyebrow="For your agents"
        title="Your agent walks into the viewing already knowing the buyer."
        lede="Every booked viewing comes with a brief: what they want, what they can afford, how they're paying and what's worrying them, with the full chat and call transcript behind it."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <article aria-label="Example lead brief" className="reveal rounded-md border border-line bg-white">
          <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-4">
            <div>
              <h3 className="text-[20px] font-normal tracking-[-0.03em] text-ink">Ahmed R.</h3>
              <p className="text-[13px] text-mute">Property Finder · Marina Gate 2 · enquired 14 days ago</p>
            </div>
            <p className="text-[13px] text-ink">Viewing <span className="text-mute">·</span> Sat 14 Nov, 11:00</p>
          </header>
          <dl className="grid grid-cols-2 border-b border-line">
            {facts.map(([k, v], i) => (
              <div key={k} className={`px-5 py-3 ${i % 2 === 0 ? 'border-r border-line' : ''} ${i < facts.length - 2 ? 'border-b border-line' : ''}`}>
                <dt className="text-[12px] text-mute">{k}</dt>
                <dd className="mt-0.5 text-[14px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="px-5 py-4">
            <p className="text-[12px] text-mute">Summary</p>
            <p className="mt-1 text-[14px] leading-relaxed text-ink">
              Serious end-user relocating from Abu Dhabi. Ready to move fast if the sea view is real; pushback on
              service charges was handled on the call. Bring the Marina Gate 2 floor plan and a JVC resale estimate.
            </p>
          </div>
        </article>

        <div className="flex flex-col gap-4">
          <article aria-label="Example transcript" className="reveal rounded-md border border-line bg-white">
            <p className="border-b border-line px-5 py-3 text-[12px] text-mute">Transcript · 23 messages · 1 call (4:12)</p>
            <ol className="divide-y divide-line">
              {transcript.map(([who, line], i) => (
                <li key={i} className="grid grid-cols-[56px_1fr] gap-3 px-5 py-3">
                  <span className={`text-[12px] ${who === 'Rabrix' ? 'text-accent-ink' : 'text-ink'}`}>{who}</span>
                  <p className="text-[13.5px] leading-snug text-ink-2" dir="auto">{line}</p>
                </li>
              ))}
            </ol>
          </article>

          <dl className="reveal divide-y divide-line rounded-md border border-line bg-white">
            {team.map(([t, b]) => (
              <div key={t} className="px-5 py-3.5">
                <dt className="text-[14px] text-ink">{t}</dt>
                <dd className="mt-0.5 text-[13.5px] leading-snug text-mute">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Container>
  </section>
);
