import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Clock, Shield, Users, Wrench } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const plans = [
  {
    title: 'Plan Mensual',
    description: 'Mantenimiento preventivo continuo para una operatividad sin interrupciones.',
    features: [
      { text: 'Personal asignado para visitas regulares', icon: <Users className="h-5 w-5 text-primary" /> },
      { text: 'Tiempos de respuesta preferenciales (48hs)', icon: <Clock className="h-5 w-5 text-primary" /> },
      { text: 'Soluciones de gasfitería, electricidad y cerrajería incluidas', icon: <Wrench className="h-5 w-5 text-primary" /> },
      { text: 'Inspecciones programadas', icon: <Check className="h-5 w-5 text-primary" /> },
    ],
  },
  {
    title: 'Plan Anual',
    description: 'Cobertura completa y estratégica para la valorización y seguridad de su activo.',
    features: [
      { text: 'Todo lo del Plan Mensual', icon: <Check className="h-5 w-5 text-primary" /> },
      { text: 'Tiempos de respuesta prioritarios (24hs)', icon: <Clock className="h-5 w-5 text-primary" /> },
      { text: 'Plan de mantenimiento anual detallado', icon: <Wrench className="h-5 w-5 text-primary" /> },
      { text: 'Incluye reparaciones menores y gestión de proveedores', icon: <Users className="h-5 w-5 text-primary" /> },
    ],
  },
  {
    title: 'Plan de Emergencia',
    description: 'Asistencia inmediata para solucionar imprevistos críticos.',
    features: [
      { text: 'Atención 24/7 para urgencias', icon: <Shield className="h-5 w-5 text-primary" /> },
      { text: 'Tiempos de respuesta garantizados (2-4hs)', icon: <Clock className="h-5 w-5 text-primary" /> },
      { text: 'Solución de problemas críticos que afecten la operatividad', icon: <Wrench className="h-5 w-5 text-primary" /> },
      { text: 'Asistencia en gasfitería, electricidad y seguridad', icon: <Check className="h-5 w-5 text-primary" /> },
    ],
  },
];

export default function MantenimientoPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'mantenimiento-hero');

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[400px] w-full text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
          <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
            <h1 className="mb-4 text-4xl font-black leading-tight md:text-6xl">Planes de Mantenimiento Institucional</h1>
            <p className="max-w-3xl text-lg text-white/80 md:text-xl">
              Soluciones integrales para garantizar la continuidad operativa y la plusvalía de sus instalaciones.
            </p>
          </div>
        </section>

        <section className="w-full py-16 md:py-24">
          <div className="container">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Nuestros Planes</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Diseñados para colegios, fundaciones, retail y empresas que requieren un socio confiable para el cuidado de su infraestructura.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {plans.map((plan) => (
                <Card key={plan.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-accent">{plan.title}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-4">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="flex-shrink-0">{feature.icon}</div>
                          <span>{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full">
                      <Link href="/#contact">Solicitar Información</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
