import Link from 'next/link';
import { Building2 } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2" aria-label="DCONPARDO Constructora Home">
          <Building2 className="h-7 w-7 text-primary" />
          <span className="text-xl font-black tracking-tight text-primary">
            DCONPARDO{' '}
            <span className="font-light text-foreground">
              Constructora
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
