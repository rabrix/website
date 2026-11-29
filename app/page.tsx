import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Problem } from "@/components/sections/Problem";
import { PhotoBand } from "@/components/sections/PhotoBand";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Integrations } from "@/components/sections/Integrations";
import { Differentiators } from "@/components/sections/Differentiators";
import { Compare } from "@/components/sections/Compare";
import { LeadBrief } from "@/components/sections/LeadBrief";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Statement />
      <HowItWorks />
      <PhotoBand />
      <Differentiators />
      <LeadBrief />
      <Integrations />
      <Compare />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </>
  );
}
