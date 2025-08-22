import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Home, ShieldCheck } from 'lucide-react';

const benefits = [
  {
    title: "Revenus Passifs",
    description: "Apprenez à générer des flux de revenus constants qui travaillent pour vous, 24h/24 et 7j/7.",
    icon: <DollarSign className="w-8 h-8 text-primary" />
  },
  {
    title: "Liberté Financière",
    description: "Prenez le contrôle de votre avenir financier et vivez la vie selon vos propres termes.",
    icon: <Home className="w-8 h-8 text-primary" />
  },
  {
    title: "Investir Sans Acheter",
    description: "Découvrez la stratégie pour vous lancer dans l'immobilier locatif sans les barrières d'un achat.",
    icon: <ShieldCheck className="w-8 h-8 text-primary" />
  }
];

export function Benefits() {
  return (
    <section id="benefits" className="py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground font-headline">
            Les Clés de Votre Succès
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Notre programme est conçu pour vous donner les outils et stratégies exacts pour réussir.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="flex flex-col text-center items-center p-6 border-2 border-transparent hover:border-primary hover:shadow-lg transition-all duration-300">
              <CardHeader className="p-0">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  {benefit.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
