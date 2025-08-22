import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const testimonials = [
  {
    type: 'video',
    name: 'Chloé L.',
    image: {
      src: "https://placehold.co/800x450",
      alt: "Témoignage vidéo de Chloé L.",
      aiHint: "happy woman talking"
    }
  },
  {
    type: 'text',
    quote: "La formation a dépassé toutes mes attentes. En 3 mois, j'ai sécurisé deux appartements et mes revenus ont explosé. C'est la meilleure décision que j'ai prise.",
    name: "Alexandre M.",
    role: "Entrepreneur",
    avatar: "https://placehold.co/100x100"
  },
  {
    type: 'text',
    quote: "Je partais de zéro, sans aucune connaissance en immobilier. Le programme est tellement clair et bien structuré que j'ai pu générer mes premiers 1500€ de bénéfice en 6 semaines.",
    name: "Sophie D.",
    role: "Freelance",
    avatar: "https://placehold.co/100x100"
  },
];

export function Testimonials() {
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground font-headline">
            Ils ont transformé leur vie. Pourquoi pas vous ?
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Découvrez les histoires de nos membres qui ont atteint la liberté financière grâce à la sous-location.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2">
                  <div className="p-1">
                    {testimonial.type === 'video' ? (
                      <Card className="relative group overflow-hidden h-full rounded-lg">
                        <Image
                          src={testimonial.image.src}
                          alt={testimonial.image.alt}
                          data-ai-hint={testimonial.image.aiHint}
                          width={800}
                          height={450}
                          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-6">
                          <div className="w-20 h-20 bg-primary/80 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                            <div style={{
                              width: 0,
                              height: 0,
                              borderTop: '16px solid transparent',
                              borderLeft: '28px solid hsl(var(--primary-foreground))',
                              borderBottom: '16px solid transparent',
                              marginLeft: '6px'
                            }}></div>
                          </div>
                           <p className="text-white text-xl font-bold mt-4">Voir le témoignage de {testimonial.name}</p>
                        </div>
                      </Card>
                    ) : (
                      <Card className="h-full flex flex-col justify-between rounded-lg">
                        <CardContent className="p-6">
                          <blockquote className="text-lg italic text-foreground">"{testimonial.quote}"</blockquote>
                        </CardContent>
                        <CardFooter className="p-6 pt-0 flex items-center">
                          <Image src={testimonial.avatar!} alt={`Avatar de ${testimonial.name}`} data-ai-hint="person portrait" width={48} height={48} className="rounded-full mr-4" />
                          <div>
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </CardFooter>
                      </Card>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
