import Image from 'next/image';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-accent text-accent-foreground">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Image
              src="https://storage.googleapis.com/monorepo-source-images/dconpardo-logo-white.png"
              alt="DCONPARDO Constructora Logo"
              width={160}
              height={38}
              className="h-10 w-auto"
            />
          </div>
          <p className="text-center text-sm text-accent-foreground/80 sm:text-left">
            &copy; {currentYear} DCONPARDO Constructora. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
