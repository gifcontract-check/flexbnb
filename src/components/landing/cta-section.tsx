import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="cta" className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center p-8 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Prêt à transformer votre vie ?</h2>
            <p className="max-w-2xl text-lg text-primary-foreground/80">
              Arrêtez de rêver à la liberté financière et commencez à la construire aujourd'hui.
            </p>
            <Button size="lg" variant="secondary" className="h-14 text-lg px-10">Je m'inscris maintenant !</Button>
          </div>
      </div>
    </section>
  );
}
