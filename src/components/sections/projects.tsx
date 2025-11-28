import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projectsData = [
  {
    id: 'project-1',
    title: 'Obra Gruesa Edificio Corporativo',
    description: 'Construcción de estructura de hormigón armado para edificio de oficinas de 10 pisos.',
  },
  {
    id: 'project-2',
    title: 'Mobiliario Retail',
    description: 'Diseño, fabricación e instalación de mobiliario para cadena de tiendas a nivel nacional.',
  },
  {
    id: 'project-3',
    title: 'Ampliación Residencial',
    description: 'Ampliación de 50m² en vivienda particular, incluyendo living-comedor y terraza.',
  },
];

export function Projects() {
  return (
    <section id="projects" className="w-full py-16 md:py-24">
      <div className="container animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Proyectos Destacados</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un vistazo a la calidad y versatilidad de nuestro trabajo en distintas áreas de la construcción.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
          {projectsData.map((project) => {
            const image = PlaceHolderImages.find((img) => img.id === project.id);
            return (
              <Card key={project.id} className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col">
                {image && (
                  <div className="relative aspect-[3/2] bg-gray-100">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
