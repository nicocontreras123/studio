import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  if (!heroImage) return null;

  return (
    <section className="relative h-[70vh] min-h-[450px] w-full text-primary-foreground md:h-[85vh] animate-fade-in">
      <Image
        src={heroImage.imageUrl}
        alt={heroImage.description}
        data-ai-hint={heroImage.imageHint}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <h1 className="mb-4 text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
          Soluciones <span className="text-primary">Confiables</span> para Cada Proyecto
        </h1>
        <p className="max-w-3xl text-lg text-primary-foreground/80 md:text-xl">
          Construcción, remodelación y mantenimiento para empresas, gobierno y particulares. Calidad y compromiso que construyen confianza.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#contact">Solicitar Cotización</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-accent">
            <Link href="/mantenimiento">Planes de Mantenimiento</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
