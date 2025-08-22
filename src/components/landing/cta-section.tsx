import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="cta" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center p-8 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">Prêt à transformer votre vie ?</h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Arrêtez de rêver à la liberté financière et commencez à la construire aujourd'hui.
            </p>
            <a href="https://shop.beacons.ai/flexbnb/b4dd91fc-9038-4ecb-8fdc-1eadd25690b6?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fflexbnb&show_back_button=true" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="h-14 text-lg px-10 transition-transform duration-300 hover:scale-105">Je m'inscris maintenant !</Button>
            </a>
          </div>
      </div>
    </section>
  );
}
