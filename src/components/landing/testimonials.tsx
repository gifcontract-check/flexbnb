import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
    avatar: "https://placehold.co/100x100"
  },
  {
    quote: "Je partais de zéro, sans aucune connaissance en immobilier. Le programme est tellement clair que j'ai généré mes premiers 1500€ de bénéfice en 6 semaines.",
    name: "Sophie D.",
    role: "Freelance",
    avatar: "https://placehold.co/100x100"
  },
  {
    quote: "Un investissement rentabilisé en quelques semaines. Le support de la communauté est un vrai plus pour rester motivé et surmonter les obstacles.",
    name: "Julien P.",
    role: "Investisseur",
    avatar: "https://placehold.co/100x100"
  }
];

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
                  <div className="p-2">
                    <Card className="h-full flex flex-col justify-between rounded-lg p-6 bg-secondary border-secondary">
                      <CardContent className="p-0">
                        <blockquote className="text-lg text-foreground">"{testimonial.quote}"</blockquote>
                      </CardContent>
                      <CardFooter className="p-0 pt-6 flex items-center">
                        <Avatar className="h-12 w-12 mr-4">
                          <AvatarImage src={testimonial.avatar} alt={`Avatar de ${testimonial.name}`} data-ai-hint="person portrait" />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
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
