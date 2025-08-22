import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const modules = [
  {
    title: "Module 1: Comprendre ce que tu t'apprêtes à construire",
    content: "Analyse du modèle économique, potentiel du marché, et comment définir une stratégie gagnante dès le départ."
  },
  {
    title: "Module 2: Les fondations légales et les règles à connaître",
    content: "Maîtrisez les aspects juridiques de la sous-location pour opérer en toute sérénité et conformité."
  },
  {
    title: "Module 3: Trouver le bon bien à sous-louer",
    content: "Les critères essentiels pour dénicher les perles rares et les zones à plus fort potentiel de rentabilité."
  },
  {
    title: "Module 4: Convaincre les propriétaires (avec scripts)",
    content: "Approches et argumentaires clés en main pour obtenir l'accord des propriétaires en toute confiance."
  },
  {
    title: "Module 5: Créer une annonce Airbnb qui cartonne",
    content: "Techniques de copywriting, photographie et optimisation pour rendre votre annonce irrésistible."
  },
  {
    title: "Module 6: Automatiser la gestion des biens",
    content: "Mettez en place des systèmes pour gérer vos locations à distance et libérer votre temps."
  },
  {
    title: "Module 7: Gérer les voyageurs et éviter les galères",
    content: "Communication, service client et astuces pour garantir des séjours parfaits et des avis 5 étoiles."
  },
  {
    title: "Module 8: Booster sa rentabilité",
    content: "Stratégies de tarification dynamique, services additionnels et optimisation fiscale pour maximiser vos profits."
  },
  {
    title: "Bonus: Plan d'action précis pour se lancer",
    content: "Votre checklist étape par étape pour passer à l'action et sécuriser votre premier bien en quelques semaines."
  }
];

export function Curriculum() {
  return (
    <section id="curriculum" className="py-12 md:py-24 lg:py-32 bg-background text-foreground">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Un Programme Complet, de A à Z
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Chaque module est une étape concrète vers votre réussite.
          </p>
        </div>
        <div className="mt-12 mx-auto max-w-4xl">
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {modules.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index} className="border-border">
                <AccordionTrigger className="text-left text-lg hover:no-underline font-semibold">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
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
