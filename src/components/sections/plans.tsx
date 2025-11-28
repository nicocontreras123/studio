import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const plansData = [
  {
    title: 'Plan Básico',
    price: 'Consultar',
    description: 'Ideal para mantenimiento preventivo y revisiones periódicas.',
    features: [
      'Inspección anual de estructura',
      'Revisión de sistema eléctrico',
      'Limpieza de canaletas',
    ],
    isFeatured: false,
  },
  {
    title: 'Plan Estándar',
    price: 'Consultar',
    description: 'El más popular para un cuidado completo y reparaciones menores.',
    features: [
      'Todo lo del Plan Básico',
      'Reparaciones eléctricas menores',
      'Revisión y ajuste de fontanería',
      'Soporte prioritario',
    ],
    isFeatured: true,
  },
  {
    title: 'Plan Premium',
    price: 'Consultar',
    description: 'Cobertura total para una tranquilidad absoluta y atención 24/7.',
    features: [
      'Todo lo del Plan Estándar',
      'Servicio de emergencia 24/7',
      'Pintura de retoque anual',
      'Gestión de proveedores',
    ],
    isFeatured: false,
  },
];

export function Plans() {
  return (
    <section id="plans" className="w-full py-16 md:py-24">
      <div className="container animate-fade-in" style={{animationDelay: '0.4s'}}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Planes de Mantenimiento</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Mantenga su inversión segura y en óptimas condiciones con nuestros planes institucionales.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-center">
          {plansData.map((plan, index) => (
            <Card key={index} className={cn('flex flex-col h-full', plan.isFeatured ? 'border-primary shadow-2xl lg:scale-105' : 'shadow-md')}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{plan.title}</CardTitle>
                <CardDescription className="min-h-[40px]">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6">
                <div className="text-center">
                  <span className="text-4xl font-bold">{plan.price}</span>
                </div>
                <ul className="space-y-3 text-left">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 flex-shrink-0 text-chart-2 mt-1" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={plan.isFeatured ? 'default' : 'secondary'}>
                   <Link href="#contact">Seleccionar Plan</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
