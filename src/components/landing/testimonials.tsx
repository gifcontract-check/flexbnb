import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const testimonials = [
  {
    quote: "La formation a dépassé toutes mes attentes. En 3 mois, j'ai sécurisé deux appartements et mes revenus ont explosé. C'est la meilleure décision que j'ai prise.",
    name: "Alexandre M.",
    role: "Entrepreneur",
    stars: 5
  },
  {
    quote: "Je partais de zéro, sans aucune connaissance en immobilier. Le programme est tellement clair que j'ai généré mes premiers 1500€ de bénéfice en 6 semaines.",
    name: "Sophie D.",
    role: "Freelance",
    stars: 5
  },
  {
    quote: "Un investissement rentabilisé en quelques semaines. Le support de la communauté est un vrai plus pour rester motivé et surmonter les obstacles.",
    name: "Julien P.",
    role: "Investisseur",
    stars: 4.5
  },
  {
    quote: "Les scripts pour convaincre les propriétaires sont une mine d'or. J'ai obtenu 3 accords en une semaine grâce à ça !",
    name: "Laura B.",
    role: "Salariée en reconversion",
    stars: 5
  },
  {
    quote: "L'automatisation a changé ma vie. Je gère 4 biens sans y passer plus de 2 heures par semaine. Incroyable.",
    name: "Thomas L.",
    role: "Expert en logistique",
    stars: 5
  },
  {
    quote: "Enfin une formation qui va droit au but. Pas de blabla inutile, que du concret et des résultats rapides.",
    name: "Clara G.",
    role: "Mère au foyer",
    stars: 4.5
  },
  {
    quote: "Le module sur les aspects légaux m'a sauvé de beaucoup d'erreurs. C'est la base pour se lancer sereinement.",
    name: "Marc V.",
    role: "Jeune diplômé",
    stars: 5
  },
  {
    quote: "J'étais sceptique au début, mais les résultats sont là. J'ai pu quitter mon job et je vis de la sous-location.",
    name: "Émilie R.",
    role: "Ancienne employée de bureau",
    stars: 5
  },
  {
    quote: "Une approche vraiment intelligente de l'immobilier. Pas besoin de crédit bancaire, c'est ce qui m'a convaincu.",
    name: "Kevin F.",
    role: "Développeur web",
    stars: 4.5
  }
];

const renderStars = (rating: number) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars.push(<Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />);
    } else if (i - 0.5 <= rating) {
      stars.push(<Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />); // Using full star for half star for simplicity
    } else {
      stars.push(<Star key={i} className="w-5 h-5 text-gray-300" />);
    }
  }
  return stars;
};


export function Testimonials() {
  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground font-headline">
            Ils ont transformé leur vie. Pourquoi pas vous ?
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Découvrez les histoires de nos membres qui ont atteint la liberté financière.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2 h-full">
                    <Card className="h-full flex flex-col justify-between rounded-lg p-6 bg-secondary border-secondary">
                      <div>
                        <div className="flex items-center mb-4">
                            {renderStars(testimonial.stars)}
                        </div>
                        <CardContent className="p-0">
                          <blockquote className="text-lg text-foreground">"{testimonial.quote}"</blockquote>
                        </CardContent>
                      </div>
                      <CardFooter className="p-0 pt-6 flex items-center">
                        <div>
                          <p className="font-semibold text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
