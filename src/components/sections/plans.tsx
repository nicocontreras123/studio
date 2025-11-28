import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Plans() {
  return (
    <section id="plans" className="w-full py-16 md:py-24">
      <div className="container animate-fade-in" style={{animationDelay: '0.6s'}}>
        <div className="mx-auto mb-12 max-w-3xl text-center">
           <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Planes de Mantenimiento Institucional</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Asegure la operatividad y valor de sus instalaciones con nuestros planes de mantenimiento diseñados para colegios, fundaciones y empresas. Ofrecemos soluciones proactivas y tiempos de respuesta garantizados.
          </p>
        </div>
        <div className="mx-auto max-w-lg text-center">
           <p className="mb-6 text-muted-foreground">
            Ofrecemos planes anuales, mensuales y de emergencia adaptados a sus necesidades específicas, con personal asignado y soluciones integrales.
          </p>
          <Button asChild size="lg">
            <Link href="/mantenimiento">
              Ver Detalles de Planes <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
