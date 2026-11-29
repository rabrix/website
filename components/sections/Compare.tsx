import React from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

// Compared by category, not by brand: individual tools vary.
const others = ['WhatsApp chatbot tools', 'AI calling tools', "Your CRM's AI"];

type Cell = boolean | string;
const rows: { label: string; cells: Cell[] }[] = [
  { label: 'Replies to every portal and Meta enquiry on WhatsApp, 24/7', cells: [true, false, false] },
  { label: 'Calls the lead when the chat goes quiet', cells: [false, true, false] },
  { label: 'Remembers the whole conversation, months later', cells: [false, false, 'Stores it'] },
  { label: 'Qualifies like a Dubai agent: off-plan or ready, cash or mortgage', cells: ['You build it', 'You script it', false] },
  { label: "Chats and calls in the buyer's language", cells: ['Partly', 'Partly', false] },
  { label: "Books the viewing on the agent's calendar", cells: ['Partly', 'Partly', false] },
  { label: 'Set up and run for you', cells: ['DIY', 'Developer build', false] },
];

const Other = ({ v }: { v: Cell }) =>
  v === true ? (
    <Check className="mx-auto h-4 w-4 text-ink-2" aria-label="Yes" />
  ) : v === false ? (
    <span className="text-[15px] text-ink/25" aria-label="No">No</span>
  ) : (
    <span className="text-[13px] text-mute">{v}</span>
  );

export const Compare: React.FC = () => (
  <section className="border-t border-line bg-sand py-24 md:py-32">
    <Container>
      <SectionHeading
        eyebrow="Why not just another tool"
        title="Most tools do one part. Rabrix does the whole job."
        lede="A WhatsApp chatbot answers but never calls. An AI calling tool calls but forgets the chat. Your CRM keeps the notes but never reaches out. Rabrix does all of it as one system, built for real estate."
      />
      <div className="reveal mt-14 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-ink">
              <th className="w-[36%] pb-4" />
              <th scope="col" className="w-[16%] pb-4 text-center">
                <Image
                  src="https://p6l2vyu7e8eitno5.public.blob.vercel-storage.com/Logos/Rabrix.png"
                  alt="Rabrix"
                  width={3264}
                  height={1241}
                  className="mx-auto -my-3 h-[52px] w-auto mix-blend-multiply"
                />
              </th>
              {others.map((c) => (
                <th key={c} scope="col" className="px-3 pb-4 text-center text-[13px] font-normal text-mute">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line">
                <th scope="row" className="py-5 pr-6 text-[15px] font-normal text-ink">{r.label}</th>
                <td className="py-5 text-center">
                  <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-accent-ink" aria-label="Yes">
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </span>
                </td>
                {r.cells.map((v, i) => (
                  <td key={i} className="px-3 py-5 text-center">
                    <Other v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6 text-[13px] text-mute">Based on what each type of tool typically offers. Individual products vary.</p>
    </Container>
  </section>
);
