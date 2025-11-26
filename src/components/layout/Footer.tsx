import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 text-sm text-foreground/60">
        <p>© {new Date().getFullYear()} Bravemark. Todos los derechos reservados.</p>
        <Link href="/contacto" className="hover:text-primary transition-colors">
          Contacto
        </Link>
      </div>
    </footer>
  );
}
