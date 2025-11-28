import { Building2 } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-accent text-accent-foreground">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Building2 className="h-7 w-7" />
            <span className="text-xl font-bold">DCONPARDO</span>
          </div>
          <p className="text-center text-sm text-accent-foreground/80 sm:text-left">
            &copy; {currentYear} DCONPARDO Constructora. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
