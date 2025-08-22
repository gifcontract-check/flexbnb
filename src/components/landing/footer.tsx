export function Footer() {
  return (
    <footer className="py-8 border-t bg-background">
      <div className="container text-center text-muted-foreground">
        <p className="text-sm">
          © {new Date().getFullYear()} FlexBnB. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
