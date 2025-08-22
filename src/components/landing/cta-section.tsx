import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src="https://placehold.co/1200x600"
            alt="Intérieur luxueux d'un penthouse au crépuscule"
            data-ai-hint="luxury penthouse twilight"
            width={1200}
            height={600}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-accent/80" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-accent-foreground p-8 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Prêt à transformer votre vie ?</h2>
            <p className="max-w-2xl text-lg text-accent-foreground/80">
              Arrêtez de rêver à la liberté financière et commencez à la construire aujourd'hui. <br/> Rejoignez des centaines d'étudiants qui ont déjà fait le grand saut.
            </p>
            <Button size="lg" className="h-14 text-lg px-10">Je m'inscris maintenant !</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
