import React from 'react';
import { Words } from '@/components/ui/Words';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lede?: React.ReactNode;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ eyebrow, title, lede, align = 'left' }) => (
  <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    <p className="reveal text-[15px] font-semibold text-accent-ink">{eyebrow}</p>
    <h2 className="mt-3 text-[36px] font-normal leading-[1.06] tracking-[-0.04em] text-ink md:text-[52px]">
      <Words text={title} />
    </h2>
    {lede && <p className="reveal mt-5 text-[18px] leading-relaxed text-ink-2">{lede}</p>}
  </div>
);
