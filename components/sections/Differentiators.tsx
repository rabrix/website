import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const points = [
  {
    title: 'Remembers every conversation',
    body: 'The budget they mentioned in March, the community they ruled out, the "call me after Eid". Every message picks up from there, months later. And when an agent leaves, the history stays with your brokerage.',
  },
  {
    title: 'Talks like a person, not a sales script',
    body: "No copy-paste openers, no asking the budget twice, no pushing a viewing in the first message. It answers the question they actually asked and moves to a viewing when the conversation is there.",
  },
  {
    title: 'Speaks the buyer\'s language',
    body: 'Arabic, English, Hindi, Hinglish, Urdu, Russian and more, on WhatsApp and on the phone. Your agents read every brief in the team language you set.',
  },
  {
    title: 'Calls, not just chats',
    body: 'WhatsApp runs 24/7. When it goes quiet, it picks up the phone between 9am and 6pm. A natural voice that holds a real conversation, not a press-1 menu.',
  },
  {
    title: 'Lead #50 gets what lead #1 got',
    body: 'Same speed, same questions, same persistence on the fiftieth enquiry of the day as on the first. Nothing gets lost in a busy inbox.',
  },
  {
    title: 'Speaks for your agent, protects your name',
    body: "It introduces itself as your agent's assistant, so the client relationship stays with your agent. A clear no ends the sequence. No chasing people who already said no.",
  },
];

export const Differentiators: React.FC = () => (
  <section className="border-t border-line py-24 md:py-32">
    <Container>
      <SectionHeading
        eyebrow="Why Rabrix"
        title="Not a chatbot. A follow-up system that never forgets."
        lede="A chatbot answers the question in front of it. Rabrix owns the lead from first enquiry to viewing, and carries the whole conversation across every chat and call."
      />
      <ol className="mt-16 border-t border-line">
        {points.map(({ title, body }, i) => (
          <li
            key={title}
            className="reveal group grid gap-3 border-b border-line py-8 transition-colors duration-300 hover:bg-sand md:grid-cols-[96px_1fr_1.1fr] md:items-baseline md:gap-8 md:px-4 md:py-10"
          >
            <span className="text-[15px] font-semibold text-accent-ink">0{i + 1}</span>
            <h3 className="text-[26px] font-normal leading-[1.15] tracking-[-0.035em] text-ink transition-transform duration-300 group-hover:translate-x-1 md:text-[32px]">
              {title}
            </h3>
            <p className="text-[16px] leading-relaxed text-ink-2">{body}</p>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);
