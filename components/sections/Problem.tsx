import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const stops = [
  {
    time: 'Minute 1',
    without: 'Same enquiry goes to every agent on the unit. Yours is at a viewing.',
    with: "Gets a WhatsApp reply from your agent's assistant, in their own language.",
  },
  {
    time: 'Hour 1',
    without: 'Another agent replied first and booked the viewing.',
    with: 'Qualified: end-user or investor, cash or mortgage, budget, community. Called when the chat went quiet.',
  },
  {
    time: 'Day 3',
    without: 'Two calls, no answer, and new enquiries keep coming in.',
    with: 'Follow-up 4 of 9, picking up exactly where the last chat left off.',
  },
  {
    time: 'Month 3',
    without: '"Call me after Eid" sits in a chat nobody had time to come back to.',
    with: 'Called back after Eid, as asked. Viewing booked.',
  },
];

export const Problem: React.FC = () => (
  <section className="border-t border-line py-24 md:py-32">
    <Container>
      <SectionHeading
        eyebrow="The problem"
        title="Busy weeks leave good buyers waiting."
        lede="Your team is out at viewings, on calls and closing deals. Meanwhile the enquiries you paid for wait for a reply. This is how a lead usually slips away, and what changes with Rabrix."
      />

      <div className="reveal mt-14 flex flex-wrap gap-6 text-[14px] text-ink-2">
        <span className="flex items-center gap-2">
          <span className="h-px w-8 border-t-2 border-dashed border-mute/60" aria-hidden /> Without Rabrix
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-8 bg-accent-ink" aria-hidden /> With Rabrix
        </span>
      </div>

      <ol className="mt-10 grid md:grid-cols-4">
        {stops.map((s) => (
          <li key={s.time} className="reveal pb-10 md:pb-0 md:pr-8">
            <p className="text-[28px] font-normal tracking-[-0.03em] text-ink md:text-[32px]">{s.time}</p>
            <div className="mt-6 border-t-2 border-dashed border-mute/40 pt-5">
              <p className="min-h-[72px] text-[15px] leading-relaxed text-mute">{s.without}</p>
            </div>
            <div className="relative mt-6 pt-5">
              <span className="draw absolute inset-x-0 top-0 h-0.5 bg-accent-ink md:-right-8" aria-hidden />
              <p className="text-[15px] leading-relaxed text-ink">{s.with}</p>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);
