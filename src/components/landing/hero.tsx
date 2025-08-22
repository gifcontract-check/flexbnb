import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] w-full flex items-center justify-center">
      <Image
        src="https://placehold.co/1920x1080"
        alt="Intérieur d'un appartement de luxe moderne avec une grande fenêtre"
        data-ai-hint="luxury apartment interior"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-accent/80" />
      <div className="relative z-10 text-center text-accent-foreground">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Maîtrisez la Sous-Location Airbnb et Créez Votre Liberté Financière
            </h1>
            <p className="text-lg md:text-xl text-accent-foreground/80">
              Générez des revenus passifs, atteignez l'indépendance financière et investissez sans acheter de bien. Notre formation complète vous guide pas à pas.
            </p>
            <div>
              <Button size="lg" className="h-12 text-base px-8">Commencer Maintenant</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
