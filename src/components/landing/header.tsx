import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex-1">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium mt-6">
                <a href="#" className="flex items-center gap-2 text-lg font-semibold text-foreground">
                  FlexBnB
                </a>
                <a href="#benefits" className="text-muted-foreground transition-colors hover:text-primary">Avantages</a>
                <a href="#curriculum" className="text-muted-foreground transition-colors hover:text-primary">Programme</a>
                <a href="#testimonials" className="text-muted-foreground transition-colors hover:text-primary">Témoignages</a>
                <a href="#faq" className="text-muted-foreground transition-colors hover:text-primary">FAQ</a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <a href="#" className="flex-1 text-center text-lg font-bold text-foreground transition-colors hover:text-primary">
          FlexBnB
        </a>

        <div className="flex-1 flex items-center justify-end">
            <nav className="hidden md:flex gap-4 mr-4">
                <a href="#benefits" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Avantages</a>
                <a href="#curriculum" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Programme</a>
                <a href="#testimonials" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Témoignages</a>
                <a href="#faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">FAQ</a>
            </nav>
            <a href="#cta" rel="noopener noreferrer">
                <Button>Rejoindre</Button>
            </a>
        </div>
      </div>
    </header>
  );
}