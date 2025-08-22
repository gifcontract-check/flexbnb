export function Footer() {
  return (
    <footer className="py-6 border-t bg-accent text-accent-foreground">
      <div className="container text-center">
        <p className="text-sm text-accent-foreground/60">
          © {new Date().getFullYear()} Airbnb Sublease Mastery. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
