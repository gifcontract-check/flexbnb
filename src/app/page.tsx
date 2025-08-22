import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Benefits } from "@/components/landing/benefits";
import { Curriculum } from "@/components/landing/curriculum";
import { Testimonials } from "@/components/landing/testimonials";
import { Faq } from "@/components/landing/faq";
import { CtaSection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { InteractiveCalculator } from "@/components/landing/interactive-calculator";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <Curriculum />
        <Testimonials />
        <Faq />
        <CtaSection />
        <InteractiveCalculator />
      </main>
      <Footer />
    </div>
  );
}
