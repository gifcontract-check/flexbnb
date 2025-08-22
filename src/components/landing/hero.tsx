import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center py-24 md:py-32 lg:py-40 space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            Maîtrisez la Sous-Location et Créez Votre Liberté Financière
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Générez des revenus passifs et investissez dans l'immobilier sans acheter de bien.
          </p>
          <div>
            <a href="https://shop.beacons.ai/flexbnb/b4dd91fc-9038-4ecb-8fdc-1eadd25690b6?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fflexbnb&show_back_button=true" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="h-12 text-base px-8 transition-transform duration-300 hover:scale-105">
                Commencer Maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
