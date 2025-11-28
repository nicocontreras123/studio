import Link from 'next/link';
import { Building2, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: '#services', label: 'Servicios' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#plans', label: 'Planes' },
  { href: '/mantenimiento', label: 'Mantenimiento' },
  { href: '#contact', label: 'Contacto' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2" aria-label="DCONPARDO Constructora Home">
            <Building2 className="h-7 w-7 text-primary" />
            <span className="text-xl font-black tracking-tight text-primary">
              DCONPARDO{' '}
              <span className="hidden font-light text-foreground sm:inline">
                Constructora
              </span>
            </span>
          </Link>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map(link => (
             <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-4 flex items-center md:hidden">
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-6 p-6">
                 <Link href="/" className="flex items-center gap-2" aria-label="DCONPARDO Constructora Home">
                    <Building2 className="h-7 w-7 text-primary" />
                    <span className="text-xl font-black tracking-tight text-primary">DCONPARDO</span>
                  </Link>
                <nav className="grid gap-4">
                  {navLinks.map(link => (
                    <Link key={link.href} href={link.href} className="text-lg font-medium text-foreground transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
