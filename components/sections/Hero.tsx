import React from 'react';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button, demoUrl } from '@/components/ui/Button';
import { Words } from '@/components/ui/Words';
// Photo: Dawid Tkocz on Unsplash (Unsplash License)
import marina from '@/public/images/dubai-marina-sunset.jpg';

// The whole journey as three iOS notifications: reply, call, booking.
const notifications = [
  {
    icon: <span className="flex h-full w-full items-center justify-center bg-[#25d366]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logos/whatsapp.svg" alt="" className="h-5 w-5 brightness-0 invert" />
    </span>,
    title: 'Omar Khalid',
    body: "Yes it's available, Ahmed. Is it to live in or as an investment?",
    time: '10:41',
  },
  {
    icon: <span className="flex h-full w-full items-center justify-center bg-[#34c759]"><Phone className="h-4 w-4 fill-white text-white" /></span>,
    title: 'Omar Khalid',
    body: 'Call · 4:12 · Picked up where the chat left off',
    time: '2d ago',
  },
  {
    icon: <span className="flex h-full w-full items-center justify-center bg-white p-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logos/googlecalendar.svg" alt="" className="h-full w-full" />
    </span>,
    title: 'Viewing: Marina Gate 2',
    body: 'Sat 11:00 · Ahmed R. · Brief attached',
    time: 'now',
  },
];

export const Hero: React.FC = () => (
  <section className="pb-20 pt-14 md:pb-28 md:pt-20">
    <Container>
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <h1 className="text-[44px] font-normal leading-[1.02] tracking-[-0.045em] text-ink sm:text-[60px] lg:text-[76px]">
          <Words text="Every enquiry answered. Every viewing booked." load />
        </h1>
        <div className="rise lg:pb-3" style={{ '--d': '0.6s' } as React.CSSProperties}>
          <p className="max-w-md text-[18px] leading-relaxed text-ink-2">
            Rabrix chats, calls and follows up with every portal and Meta lead in the buyer&apos;s language, until the
            viewing is in your agent&apos;s calendar.
          </p>
          <Button href={demoUrl} arrow className="mt-8">
            Book a demo
          </Button>
        </div>
      </div>
    </Container>

    <Container size="wide" className="mt-14 md:mt-20">
      <div className="relative">
        <div className="relative h-[380px] overflow-clip rounded-[28px] md:h-[620px]">
          <Image
            src={marina}
            alt="Dubai Marina towers at sunset with a yacht on the water"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="hero-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6 hidden text-[13px] text-white/80 md:block">Dubai Marina · 6:42 pm</p>
        </div>

        <ul
          className="relative z-10 mx-auto -mt-28 w-[92%] max-w-[380px] space-y-2.5 md:absolute md:right-10 md:top-10 md:mt-0 md:w-[360px]"
          aria-label="Example notifications: WhatsApp reply, follow-up call, viewing booked"
        >
          {notifications.map((n, i) => (
            <li
              key={n.title + n.time}
              className="rise flex items-start gap-3 rounded-[22px] bg-white/95 p-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5 backdrop-blur-xl"
              style={{ '--d': `${0.9 + i * 0.8}s` } as React.CSSProperties}
            >
              <span className="h-9 w-9 shrink-0 overflow-hidden rounded-[9px]">{n.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-2 text-[13px] font-semibold text-black">
                  {n.title}
                  <span className="shrink-0 font-normal text-[#8a8a8e]">{n.time}</span>
                </p>
                <p className="text-[13px] leading-snug text-[#3a3a3c]">{n.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);
