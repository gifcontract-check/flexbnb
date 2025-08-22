import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const modules = [
  {
    title: "Module 1: Les Fondamentaux de la Sous-Location",
    content: "Comprendre le business model, l'analyse du marché, le potentiel de revenus, et les aspects légaux et contractuels essentiels."
  },
  {
    title: "Module 2: Trouver et Sécuriser les Meilleurs Biens",
    content: "Techniques de recherche avancées, négociation avec les propriétaires, et signature de contrats de sous-location bétons."
  },
  {
    title: "Module 3: Aménagement et Photographie Professionnelle",
    content: "Optimiser l'espace pour maximiser les revenus, conseils de décoration à petit budget, et techniques de photographie qui font vendre."
  },
  {
    title: "Module 4: Création et Optimisation de votre Annonce Airbnb",
    content: "Rédiger un titre accrocheur, une description persuasive, et paramétrer votre annonce pour une visibilité maximale."
  },
  {
    title: "Module 5: Stratégies de Prix Dynamiques et Gestion des Réservations",
    content: "Maîtriser les outils de tarification pour maximiser vos profits et automatiser la gestion des réservations et de la communication."
  },
  {
    title: "Module 6: Excellence Opérationnelle et Satisfaction Client",
    content: "Processus de check-in/check-out, gestion du nettoyage, et comment obtenir des avis 5 étoiles à chaque séjour."
  },
];

export function Curriculum() {
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-accent text-accent-foreground">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Un Programme Complet, de A à Z
          </h2>
          <p className="text-accent-foreground/80 md:text-xl/relaxed">
            Chaque module est une étape concrète vers votre réussite. Nous avons simplifié le complexe pour vous rendre l'ascension la plus fluide possible.
          </p>
        </div>
        <div className="mt-12 mx-auto max-w-4xl">
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {modules.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index} className="border-accent-foreground/20">
                <AccordionTrigger className="text-left text-lg hover:no-underline font-semibold">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-accent-foreground/80">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
