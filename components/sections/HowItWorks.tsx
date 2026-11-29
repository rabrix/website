'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  BatteryFull, Bath, BedDouble, Camera, ChevronDown, ChevronLeft, Grid3x3, Heart, Mail, MapPin, Menu, Mic, MicOff,
  Phone as PhoneIcon, PhoneOff, Plus, Ruler, Search, Share, Signal, UserPlus, Video, Volume2, Wifi,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import marina from '@/public/images/dubai-marina-sunset.jpg';

/* ---------- Realistic phone screens, one per step ---------- */

const StatusBar = ({ dark = false, callPill = false }: { dark?: boolean; callPill?: boolean }) => (
  <div className={`flex items-center justify-between px-6 pb-1 pt-2.5 text-[12px] font-semibold ${dark ? 'text-white' : 'text-black'}`}>
    {callPill ? <span className="rounded-full bg-[#34c759] px-2 text-white">9:41</span> : <span>9:41</span>}
    <span className="flex items-center gap-1">
      <Signal className="h-3.5 w-3.5" strokeWidth={2.5} />
      <Wifi className="h-3.5 w-3.5" strokeWidth={2.5} />
      <BatteryFull className="h-4 w-4" strokeWidth={2} />
    </span>
  </div>
);

const ListingScreen = () => (
  <div className="relative flex h-full flex-col bg-white text-black">
    <StatusBar />
    <div className="flex items-center justify-between px-3 py-1.5">
      <ChevronLeft className="h-5 w-5" />
      <span className="flex gap-3"><Share className="h-4 w-4" /><Heart className="h-4 w-4" /></span>
    </div>
    <div className="relative h-[34%] shrink-0">
      <Image src={marina} alt="" fill sizes="300px" className="object-cover" />
      <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">1 / 18</span>
    </div>
    <div className="flex-1 px-3.5 pt-3">
      <p className="text-[11px] text-[#6b6b6b]">Apartment</p>
      <p className="text-[19px] font-bold tracking-[-0.02em]">2,850,000 <span className="text-[12px] font-semibold">AED</span></p>
      <div className="mt-1.5 flex gap-3 text-[11px] text-[#3a3a3a]">
        <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />2</span>
        <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />3</span>
        <span className="flex items-center gap-1"><Ruler className="h-3.5 w-3.5" />1,350 sqft</span>
      </div>
      <p className="mt-2 text-[12.5px] font-semibold leading-snug">Full sea view | High floor | Vacant on transfer</p>
      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#6b6b6b]"><MapPin className="h-3 w-3" />Marina Gate 2, Dubai Marina, Dubai</p>
      <div className="mt-3 flex items-center gap-2 border-t border-[#eee] pt-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8eef0] text-[10px] font-semibold text-accent-ink">OK</span>
        <div>
          <p className="text-[11.5px] font-semibold">Omar Khalid</p>
          <p className="text-[10px] text-[#6b6b6b]">Property consultant · Arabic, English</p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-1.5 border-t border-[#eee] bg-white px-3 pb-5 pt-2.5 text-[11.5px] font-semibold">
      <span className="flex h-9 items-center justify-center gap-1 rounded-md border border-[#ddd]"><PhoneIcon className="h-3.5 w-3.5" />Call</span>
      <span className="flex h-9 items-center justify-center gap-1 rounded-md border border-[#ddd]"><Mail className="h-3.5 w-3.5" />Email</span>
      <span className="relative flex h-9 items-center justify-center gap-1 rounded-md bg-[#25d366] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/whatsapp.svg" alt="" className="h-3.5 w-3.5 brightness-0 invert" />
        WhatsApp
        <span className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-[#25d366]" aria-hidden />
      </span>
    </div>
  </div>
);

// One conversation, as it actually happens in each language buyers use.
const chats: { lang: string; rtl?: boolean; msgs: [boolean, string][] }[] = [
  { lang: 'English', msgs: [
    [true, 'Hi, is the 2 bed in Marina Gate still available?'],
    [false, 'Hi Ahmed, yes it is! Is it to live in or as an investment?'],
    [true, 'To live. Moving in March'],
    [false, 'Great. Cash or mortgage, and roughly what budget?'],
    [true, 'Mortgage, pre-approved up to 3M'],
  ] },
  { lang: 'Hinglish', msgs: [
    [true, 'Hi, Marina Gate wala 2 bed abhi available hai?'],
    [false, 'Hi Ahmed, haan available hai! Khud rehne ke liye ya investment?'],
    [true, 'Khud ke liye. March mein shift karna hai'],
    [false, 'Badhiya. Cash ya mortgage? Budget roughly kitna hai?'],
    [true, 'Mortgage, 3M tak pre-approved hai'],
  ] },
  { lang: 'العربية', rtl: true, msgs: [
    [true, 'مرحبا، هل شقة الغرفتين في مارينا جيت لا تزال متاحة؟'],
    [false, 'أهلاً أحمد، نعم متاحة! هل هي للسكن أم للاستثمار؟'],
    [true, 'للسكن. سننتقل في مارس'],
    [false, 'رائع. كاش أم تمويل عقاري؟ وما هي الميزانية تقريباً؟'],
    [true, 'تمويل، موافقة مبدئية حتى ٣ مليون'],
  ] },
  { lang: 'اردو', rtl: true, msgs: [
    [true, 'السلام علیکم، کیا مرینا گیٹ والا دو بیڈروم فلیٹ ابھی دستیاب ہے؟'],
    [false, 'وعلیکم السلام احمد، جی دستیاب ہے! رہائش کے لیے یا سرمایہ کاری؟'],
    [true, 'رہائش کے لیے۔ مارچ میں شفٹ ہونا ہے'],
    [false, 'بہت خوب۔ کیش یا مارگیج؟ بجٹ تقریباً کتنا ہے؟'],
    [true, 'مارگیج، ۳ ملین تک منظوری ہے'],
  ] },
  { lang: 'Русский', msgs: [
    [true, 'Здравствуйте, квартира с двумя спальнями в Marina Gate ещё доступна?'],
    [false, 'Здравствуйте, Ахмед! Да, доступна. Для себя или для инвестиции?'],
    [true, 'Для себя. Переезжаем в марте'],
    [false, 'Отлично. Наличные или ипотека? Какой бюджет примерно?'],
    [true, 'Ипотека, одобрена до 3 млн'],
  ] },
];

const ChatScreen = ({ lang = 0 }: { lang?: number }) => {
  const c = chats[lang];
  return (
    <div className="flex h-full flex-col bg-[#efeae2] text-black">
      <div className="bg-[#f6f6f6]">
        <StatusBar />
        <div className="flex items-center gap-2 border-b border-[#e0e0e0] px-2 pb-2">
          <ChevronLeft className="h-5 w-5 text-[#007aff]" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-ink text-[10px] font-semibold text-white">OK</span>
          <div className="flex-1">
            <p className="text-[12.5px] font-semibold leading-tight">Omar Khalid</p>
            <p className="text-[10px] text-[#8a8a8a]">online</p>
          </div>
          <Video className="h-4 w-4 text-[#007aff]" />
          <PhoneIcon className="ml-3 mr-1 h-4 w-4 text-[#007aff]" />
        </div>
      </div>
      <div key={lang} className="flex-1 space-y-1.5 overflow-hidden px-2.5 py-2.5 text-[11.5px] leading-snug">
        <p className="mx-auto mb-1 w-fit rounded-md bg-white/80 px-2 py-0.5 text-[10px] text-[#666]">Today</p>
        {c.msgs.map(([mine, t], i) => (
          <div key={i} className={`rise flex ${mine ? 'justify-end' : 'justify-start'}`} style={{ '--d': `${i * 0.25}s` } as React.CSSProperties}>
            <p dir={c.rtl ? 'rtl' : undefined} className={`max-w-[80%] rounded-lg px-2 py-1 shadow-[0_1px_0_rgba(0,0,0,0.08)] ${mine ? 'bg-[#d9fdd3]' : 'bg-white'}`}>
              {t}
              <span className="ms-2 inline-block align-bottom text-[9px] text-[#8a8a8a]" dir="ltr">
                10:4{i}{mine && <span className="ms-0.5 text-[#53bdeb]">✓✓</span>}
              </span>
            </p>
          </div>
        ))}
        <div className="rise flex" style={{ '--d': `${c.msgs.length * 0.25}s` } as React.CSSProperties}>
          <p className="flex gap-1 rounded-lg bg-white px-2.5 py-2 shadow-[0_1px_0_rgba(0,0,0,0.08)]" aria-label="typing">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#9a9a9a]" style={{ animationDelay: `${d * 150}ms` }} />
            ))}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-[#f6f6f6] px-2.5 pb-5 pt-2 text-[#007aff]">
        <Plus className="h-5 w-5" />
        <span className="h-7 flex-1 rounded-full border border-[#ddd] bg-white" />
        <Camera className="h-4 w-4" />
        <Mic className="h-4 w-4" />
      </div>
    </div>
  );
};

const callButtons = [
  { icon: Volume2, label: 'audio' },
  { icon: Video, label: 'FaceTime' },
  { icon: MicOff, label: 'mute' },
  { icon: UserPlus, label: 'add' },
  { icon: PhoneOff, label: 'end', end: true },
  { icon: Grid3x3, label: 'keypad' },
];

const CallScreen = () => (
  <div className="flex h-full flex-col bg-gradient-to-b from-[#5b6670] via-[#363c43] to-[#1c1c1e] text-white">
    <StatusBar dark callPill />
    <div className="mt-[18%] text-center">
      <p className="text-[26px] font-normal tracking-[-0.02em]">Omar Khalid</p>
      <p className="mt-1 text-[14px] text-white/70">01:24</p>
    </div>
    <div className="mt-auto grid grid-cols-3 gap-x-4 gap-y-5 px-7 pb-12">
      {callButtons.map(({ icon: Icon, label, end }) => (
        <div key={label} className="flex flex-col items-center gap-1.5">
          <span className={`flex h-[58px] w-[58px] items-center justify-center rounded-full ${end ? 'bg-[#ff3b30]' : 'bg-white/20 backdrop-blur'}`}>
            <Icon className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <span className="text-[11px]">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

const hours = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM'];

const CalendarScreen = () => (
  <div className="relative flex h-full flex-col bg-white text-[#1f1f1f]">
    <StatusBar />
    <div className="flex items-center gap-3 px-4 py-2">
      <Menu className="h-5 w-5 text-[#444]" />
      <p className="flex flex-1 items-center gap-0.5 text-[17px]">November <ChevronDown className="h-4 w-4" /></p>
      <Search className="h-4.5 w-4.5 text-[#444]" />
      <span className="flex h-5 w-5 items-center justify-center rounded border-2 border-[#444] text-[8px] font-bold text-[#444]">14</span>
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7b1fa2] text-[10px] text-white">O</span>
    </div>
    <div className="flex items-center gap-3 border-b border-[#eee] px-4 pb-2">
      <div className="w-9 text-center">
        <p className="text-[10px] font-medium text-[#1a73e8]">Sat</p>
        <p className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#1a73e8] text-[15px] text-white">14</p>
      </div>
    </div>
    <div className="relative flex-1 overflow-hidden">
      {hours.map((h, i) => (
        <div key={h} className="absolute inset-x-0 flex items-start gap-2 pl-3" style={{ top: i * 52 + 8 }}>
          <span className="w-9 text-right text-[9.5px] text-[#70757a]">{h}</span>
          <span className="mt-1.5 h-px flex-1 bg-[#eee]" />
        </div>
      ))}
      <div className="absolute left-[56px] right-3 rounded-md bg-[#7986cb] px-2 py-1 text-[10.5px] text-white" style={{ top: 26 + 13, height: 24 }}>
        Team catch-up, 9:30 – 10am
      </div>
      <div className="absolute left-[56px] right-3 rounded-md bg-[#039be5] px-2 py-1.5 text-white" style={{ top: 2 * 52 + 13, height: 40 }}>
        <p className="text-[11px] font-semibold leading-tight">Viewing: Marina Gate 2 · Ahmed R.</p>
        <p className="text-[10px] leading-tight text-white/90">11 – 11:45am · Dubai Marina</p>
      </div>
      <span className="absolute bottom-6 right-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d3e3fd] text-[#041e49] shadow-md">
        <Plus className="h-6 w-6" />
      </span>
    </div>
    {/* iOS notification: the brief arrives with the booking */}
    <div className="rise absolute inset-x-2 top-8 rounded-2xl bg-white p-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] ring-1 ring-black/5 backdrop-blur" style={{ '--d': '0.6s' } as React.CSSProperties}>
      <div className="flex items-start gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-ink text-[12px] font-bold text-white">R</span>
        <div className="min-w-0 flex-1">
          <p className="flex justify-between text-[11px] font-semibold">Lead brief: Ahmed R. <span className="font-normal text-[#8a8a8a]">now</span></p>
          <p className="truncate text-[10.5px] text-[#3a3a3a]">End-user · AED 2.6–3M · Mortgage · Sat 11am</p>
        </div>
      </div>
    </div>
  </div>
);

const steps: { title: string; body: string; Screen: React.ComponentType<{ lang?: number }> }[] = [
  {
    title: 'Enquiry in, WhatsApp opens',
    body: "A buyer taps WhatsApp on your Property Finder or Bayut listing, your Meta ad or your website. The chat lands with Rabrix, not on a busy agent's phone.",
    Screen: ListingScreen,
  },
  {
    title: 'Qualified the way your best agent would',
    body: "It replies 24/7 as your agent's assistant, in whatever language the buyer writes, and covers what matters: end-user or investor, off-plan or ready, cash or mortgage, budget, community and move-in date.",
    Screen: ChatScreen,
  },
  {
    title: 'Called when the chat goes quiet',
    body: 'No reply? It calls with a natural voice between 9am and 6pm, and follows up 7 to 9 times across WhatsApp and calls. A clear no ends it.',
    Screen: CallScreen,
  },
  {
    title: 'Viewing booked, agent briefed',
    body: "The viewing lands on your agent's Google or Outlook calendar, with the brief and full transcript in your team's language. The lead updates in your CRM.",
    Screen: CalendarScreen,
  },
];

const Phone = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative overflow-clip rounded-[44px] border-[10px] border-[#111] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)] ${className}`}>
    <span className="absolute left-1/2 top-2 z-20 h-5 w-[78px] -translate-x-1/2 rounded-full bg-[#111]" aria-hidden />
    {children}
  </div>
);

const LangSwitch = ({ lang }: { lang: number }) => (
  <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[14px]" aria-label="Conversation languages">
    {chats.map((c, i) => (
      <span key={c.lang} className={`transition-colors duration-300 ${i === lang ? 'text-ink' : 'text-ink/30'}`}>{c.lang}</span>
    ))}
  </p>
);

export const HowItWorks: React.FC = () => {
  const [active, setActive] = useState(0);
  const [lang, setLang] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // The step crossing the middle of the viewport drives the pinned phone.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // While the chat step is showing, replay the conversation in the next language.
  useEffect(() => {
    if (active !== 1) return;
    const t = setInterval(() => setLang((l) => (l + 1) % chats.length), 3800);
    return () => clearInterval(t);
  }, [active]);

  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-line bg-sand py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="How it works" title="From enquiry to viewing, without an agent chasing it." />

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-24">
          <ol>
            {steps.map(({ title, body, Screen }, i) => (
              <li
                key={title}
                ref={(el) => { refs.current[i] = el; }}
                data-i={i}
                className={`flex flex-col justify-center border-l-2 py-12 pl-8 transition-colors duration-500 lg:min-h-[72vh] ${
                  active === i ? 'border-accent-ink' : 'border-line'
                }`}
              >
                <span className="text-[15px] font-semibold text-accent-ink">Step {i + 1}</span>
                <h3
                  className={`mt-3 text-[30px] font-normal leading-[1.1] tracking-[-0.035em] transition-colors duration-500 md:text-[40px] ${
                    active === i ? 'text-ink' : 'text-ink/30'
                  }`}
                >
                  {title}
                </h3>
                <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-2">{body}</p>
                {i === 1 && <LangSwitch lang={lang} />}
                <Phone className="mt-8 h-[500px] w-[250px] lg:hidden">
                  <Screen lang={lang} />
                </Phone>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-300px)]">
              <Phone className="h-[600px] w-[300px]">
                {steps.map(({ title, Screen }, i) => (
                  <div
                    key={title}
                    aria-hidden={active !== i}
                    className={`absolute inset-0 transition-all duration-500 ${
                      active === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
                    }`}
                  >
                    <Screen lang={lang} />
                  </div>
                ))}
              </Phone>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
