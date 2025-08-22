import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const benefits = [
  {
    title: "Revenus Passifs",
    description: "Apprenez à générer des flux de revenus constants qui travaillent pour vous, 24h/24 et 7j/7, pour une véritable tranquillité d'esprit.",
    image: {
      src: "https://placehold.co/600x400",
      alt: "Vue d'un salon moderne et ensoleillé",
      aiHint: "modern sunny livingroom"
    }
  },
  {
    title: "Liberté Financière",
    description: "Prenez le contrôle de votre avenir financier et vivez la vie selon vos propres termes, sans les contraintes d'un emploi traditionnel.",
    image: {
      src: "https://placehold.co/600x400",
      alt: "Personne travaillant sur un ordinateur portable dans un café chic",
      aiHint: "person laptop chic"
    }
  },
  {
    title: "Investir Sans Acheter",
    description: "Découvrez la stratégie pour vous lancer dans l'immobilier locatif à haut rendement sans les barrières à l'entrée d'un achat.",
    image: {
      src: "https://placehold.co/600x400",
      alt: "Clés d'appartement sur un contrat",
      aiHint: "apartment keys contract"
    }
  }
];

export function Benefits() {
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground font-headline">
            Les Clés de Votre Succès
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Notre programme est conçu pour vous donner les outils et stratégies exacts pour réussir dans la sous-location, de manière éthique et professionnelle.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl rounded-lg">
              <div className="relative w-full aspect-[16/10]">
                <Image 
                  src={benefit.image.src}
                  alt={benefit.image.alt}
                  data-ai-hint={benefit.image.aiHint}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-foreground">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
