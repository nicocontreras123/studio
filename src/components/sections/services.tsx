import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { HardHat, Store, Home } from 'lucide-react';
import type { ReactElement } from 'react';

const servicesData: {id: string; title: string; description: string; icon: ReactElement}[] = [
  {
    id: 'service-b2b',
    title: 'B2B y Gobierno',
    description: 'Construcción de tiendas, obra gruesa y mobiliario para retail. Proyectos de licitación y gubernamentales con los más altos estándares de calidad y seriedad.',
    icon: <HardHat className="h-10 w-10 text-primary" />
  },
  {
    id: 'service-retail',
    title: 'Retail y Mobiliario',
    description: 'Soluciones integrales para el sector retail, incluyendo la fabricación e instalación de mobiliario a medida y la construcción completa de locales comerciales.',
    icon: <Store className="h-10 w-10 text-primary" />
  },
  {
    id: 'service-residential',
    title: 'Remodelaciones Particulares',
    description: 'Transformamos su hogar. Realizamos ampliaciones, remodelaciones de cocinas, baños y espacios interiores, enfocados en la calidad y el detalle.',
    icon: <Home className="h-10 w-10 text-primary" />
  }
];

export function Services() {
  return (
    <section id="services" className="w-full py-16 md:py-24 bg-secondary/50">
      <div className="container animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Nuestras Líneas de Negocio</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ofrecemos soluciones especializadas para cada tipo de cliente, garantizando siempre la máxima calidad y profesionalismo.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
          {servicesData.map((service) => {
            const image = PlaceHolderImages.find((img) => img.id === service.id);
            return (
              <Card key={service.id} className="overflow-hidden text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col">
                {image && (
                  <div className="bg-gray-100 aspect-[3/2] relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="pb-6 flex-grow">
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
