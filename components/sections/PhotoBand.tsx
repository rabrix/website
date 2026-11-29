import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
// Photo: August Togbor on Unsplash (Unsplash License)
import burj from '@/public/images/burj-khalifa-dawn.jpg';

// "Hello" as buyers actually open a chat. Cycles via CSS (.cycle-word in globals.css).
const greetings = [
  { text: 'Hello', lang: 'en' },
  { text: 'مرحبا', lang: 'ar' },
  { text: 'नमस्ते', lang: 'hi' },
  { text: 'السلام علیکم', lang: 'ur' },
  { text: 'Здравствуйте', lang: 'ru' },
  { text: 'Kaise ho?', lang: 'en' },
];

export const PhotoBand: React.FC = () => (
  <section className="relative overflow-clip">
    <Image
      src={burj}
      alt="Dubai skyline and Burj Khalifa at dawn"
      fill
      placeholder="blur"
      sizes="100vw"
      className="parallax object-cover object-[50%_70%]"
    />
    <Container className="relative flex min-h-[86vh] flex-col justify-between py-20 md:py-28">
      <p className="reveal max-w-sm text-[15px] font-semibold text-ink">Every language your buyers write in</p>

      <div className="relative h-[1.15em] text-[64px] font-normal leading-none tracking-[-0.05em] text-ink sm:text-[110px] lg:text-[160px]" aria-hidden>
        {greetings.map((g, i) => (
          <span
            key={g.text}
            lang={g.lang}
            className="cycle-word absolute inset-x-0 top-0 whitespace-nowrap"
            style={{ '--i': i } as React.CSSProperties}
          >
            {g.text}
          </span>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
        <p className="reveal max-w-md text-[26px] font-normal leading-[1.15] tracking-[-0.035em] text-ink md:text-[34px]">
          They write in their language. Rabrix replies, follows up and calls in it.
        </p>
        <p className="reveal max-w-sm text-[16px] leading-relaxed text-ink md:justify-self-end">
          Arabic, English, Hindi, Hinglish, Urdu, Russian and more. Your agents read every brief in the team language
          you set.
        </p>
      </div>
    </Container>
  </section>
);
