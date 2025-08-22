import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="text-lg font-bold text-foreground transition-colors hover:text-primary">
          FlexBnB
        </a>
        <nav className="hidden md:flex gap-4">
            <a href="#benefits" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Avantages</a>
            <a href="#curriculum" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Programme</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Témoignages</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">FAQ</a>
        </nav>
        <a href="https://shop.beacons.ai/flexbnb/b4dd91fc-9038-4ecb-8fdc-1eadd25690b6?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fflexbnb&show_back_button=true" target="_blank" rel="noopener noreferrer">
            <Button>Rejoindre</Button>
        </a>
      </div>
    </header>
  );
}
