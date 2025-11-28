import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Wrench, Paintbrush, Home, ClipboardList } from 'lucide-react';
import type { ReactElement } from 'react';

const servicesData: {id: string; title: string; description: string; icon: ReactElement}[] = [
  {
    id: 'service-design',
    title: 'Diseño y Planificación',
    description: 'Creamos planos detallados y visualizaciones 3D para dar vida a su visión antes de la construcción.',
    icon: <ClipboardList className="h-10 w-10 text-primary" />
  },
  {
    id: 'service-residential',
    title: 'Construcción Residencial',
    description: 'Edificamos hogares de alta calidad, desde cimientos hasta acabados, con los mejores materiales.',
    icon: <Home className="h-10 w-10 text-primary" />
  },
  {
    id: 'service-remodeling',
    title: 'Remodelaciones',
    description: 'Transformamos espacios existentes para mejorar su funcionalidad, estética y valor.',
    icon: <Paintbrush className="h-10 w-10 text-primary" />
  },
  {
    id: 'service-maintenance',
    title: 'Mantenimiento General',
    description: 'Ofrecemos planes de mantenimiento preventivo y correctivo para todo tipo de edificaciones.',
    icon: <Wrench className="h-10 w-10 text-primary" />
  }
];

export function Services() {
  return (
    <section id="services" className="w-full py-16 md:py-24 bg-secondary/50">
      <div className="container animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Nuestros Servicios</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Desde la idea inicial hasta la entrega final, ofrecemos un abanico completo de soluciones para su proyecto.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => {
            const image = PlaceHolderImages.find((img) => img.id === service.id);
            return (
              <Card key={service.id} className="overflow-hidden text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                {image && (
                  <div className="bg-gray-100">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      width={600}
                      height={400}
                      className="w-full object-cover"
                    />
                  </div>
                )}
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
