import React from 'react';
import { Plus } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { faqs } from '@/lib/faq-schema';

export const FAQ: React.FC = () => (
  <section id="faq" className="scroll-mt-16 border-t border-line py-24 md:py-32">
    <Container>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow="FAQ" title="Questions team leaders ask us." />
        <div className="reveal divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium tracking-[-0.01em] text-ink">
                {f.question}
                <Plus className="h-4 w-4 shrink-0 text-mute transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink-2">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
