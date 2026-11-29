import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button, demoUrl } from '@/components/ui/Button';
// Photo: Dawid Tkocz on Unsplash (Unsplash License)
import marinaNight from '@/public/images/dubai-marina-night.jpg';

export const FinalCTA: React.FC = () => (
  <section className="pb-6">
    <Container size="wide">
      <div className="relative overflow-hidden rounded-[28px] px-6 py-28 text-center md:py-40">
        <Image
          src={marinaNight}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="reveal relative">
          <h2 className="mx-auto max-w-3xl text-[40px] font-normal leading-[1.05] tracking-[-0.045em] text-white md:text-[68px]">
            See it work on your own enquiries.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/75">
            A short walkthrough with your lead sources, your agents and your numbers. Then decide.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href={demoUrl} arrow>
              Book a demo
            </Button>
          </div>
        </div>
      </div>
    </Container>
  </section>
);
