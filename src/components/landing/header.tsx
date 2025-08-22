import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="#" className="flex items-center text-lg font-bold text-foreground transition-colors hover:text-primary">
          FlexBnB
        </a>
        <nav className="hidden md:flex gap-4">
            <a href="#benefits" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Avantages</a>
            <a href="#curriculum" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Programme</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Témoignages</a>
            <a href="#faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">FAQ</a>
        </nav>
        <a href="#cta" rel="noopener noreferrer">
            <Button>Rejoindre</Button>
        </a>
      </div>
    </header>
  );
}