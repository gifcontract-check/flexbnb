import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Ai-je besoin de beaucoup d'argent pour commencer ?",
    answer: "Non, c'est l'un des plus grands avantages. Notre méthode se concentre sur la sous-location, ce qui vous permet de commencer avec un investissement minimal."
  },
  {
    question: "Est-ce que la sous-location Airbnb est légale ?",
    answer: "Oui, à condition de le faire correctement. Nous consacrons un module entier aux aspects légaux pour vous assurer que vous opérez en toute conformité."
  },
  {
    question: "Combien de temps faut-il pour voir les premiers résultats ?",
    answer: "Nos membres les plus rapides sécurisent leur premier appartement en moins d'un mois et commencent à générer des revenus immédiatement après."
  },
  {
    question: "Cette formation est-elle adaptée aux débutants ?",
    answer: "Absolument. Le programme est conçu pour vous guider pas à pas, même si vous n'avez aucune expérience en immobilier."
  },
  {
    question: "Quel type de support est inclus avec la formation ?",
    answer: "Vous aurez accès à une communauté privée d'entraide et à des sessions de questions-réponses en direct pour vous accompagner."
  }
]

export function Faq() {
  return (
    <section id="faq" className="py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground font-headline">
            Questions Fréquemment Posées
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Toutes les réponses à vos interrogations pour vous lancer en toute confiance.
          </p>
        </div>
        <div className="mt-12 mx-auto max-w-4xl">
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left text-lg hover:no-underline font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
