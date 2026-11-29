import React from 'react';
import { Container } from '@/components/ui/Container';

const text =
  'Your agents do their best work face to face. Rabrix keeps their pipeline full in the background, so every enquiry gets a reply, every follow-up happens on time, and every buyer feels looked after in their own language.';

// Words fill from pale to ink in reading order as the paragraph scrolls through (see .fill in globals.css).
export const Statement: React.FC = () => (
  <section className="border-t border-line py-28 md:py-40">
    <Container>
      <p className="statement max-w-5xl text-[34px] font-normal leading-[1.12] tracking-[-0.04em] text-ink md:text-[58px]">
        {text.split(' ').map((w, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            <span className="fill" style={{ '--i': i } as React.CSSProperties}>{w}</span>
          </React.Fragment>
        ))}
      </p>
    </Container>
  </section>
);
