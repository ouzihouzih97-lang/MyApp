import { Demo } from "@/components/landing/demo";
import { Faq } from "@/components/landing/faq";
import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";
import { Problem } from "@/components/landing/problem";
import { Solution } from "@/components/landing/solution";
import { Story } from "@/components/landing/story";
import {
  TestimonialTopics,
  TransparencyCommitment,
} from "@/components/landing/testimonials";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Problem />
        <Solution />
        <Demo />
        <Story />
        <Pricing />
        <TransparencyCommitment />
        <Faq />
        <TestimonialTopics />
      </main>
      <SiteFooter />
    </>
  );
}
