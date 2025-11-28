'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Phone, MessageSquare, Loader2 } from 'lucide-react';
import { useState, useTransition } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { submitContactForm } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/card';


const contactSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres.' }),
  company: z.string().optional(),
  email: z.string().email({ message: 'Por favor, ingrese un email válido.' }),
  phone: z.string().optional(),
  requestType: z.string({ required_error: 'Debe seleccionar un tipo de solicitud.' }),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [isPending, startTransition] = useTransition();
  const [formState, setFormState] = useState<{ success: boolean; message: string } | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = (values: ContactFormValues) => {
    setFormState(null);
    startTransition(async () => {
      const formData = new FormData();
      for (const key in values) {
        // @ts-ignore
        if (values[key]) formData.append(key, values[key]);
      }
      
      const result = await submitContactForm(formData);
      setFormState(result);

      if (result.success) {
        form.reset();
      }
    });
  };

  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-secondary/50">
      <div className="container animate-fade-in" style={{animationDelay: '0.6s'}}>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-accent md:text-4xl">Contáctenos</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            ¿Listo para empezar su próximo proyecto? Complete el formulario o contáctenos directamente.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Card>
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <FormField control={form.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre Completo</FormLabel>
                            <FormControl><Input placeholder="Su nombre" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField control={form.control} name="company" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Empresa (Opcional)</FormLabel>
                            <FormControl><Input placeholder="Nombre de su empresa" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                       <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl><Input type="email" placeholder="su@email.com" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Teléfono (Opcional)</FormLabel>
                            <FormControl><Input placeholder="+1 (555) 123-4567" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField control={form.control} name="requestType" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tipo de Solicitud</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Seleccione una opción" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="cotizacion">Cotización de Proyecto</SelectItem>
                              <SelectItem value="mantenimiento">Plan de Mantenimiento</SelectItem>
                              <SelectItem value="consulta">Consulta General</SelectItem>
                              <SelectItem value="otro">Otro</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField control={form.control} name="message" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mensaje</FormLabel>
                          <FormControl><Textarea placeholder="Cuéntenos sobre su proyecto..." className="min-h-[120px]" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {formState && (
                      <Alert variant={formState.success ? 'default' : 'destructive'}>
                        <AlertTitle>{formState.success ? 'Mensaje Enviado' : 'Error al Enviar'}</AlertTitle>
                        <AlertDescription>{formState.message}</AlertDescription>
                      </Alert>
                    )}
                    <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                      {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enviando...</> : 'Enviar Mensaje'}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-lg bg-card p-8 shadow-sm h-full">
                <h3 className="mb-6 text-xl font-bold text-accent">Información de Contacto Directo</h3>
                <ul className="space-y-6">
                    <li className="flex items-start gap-4">
                        <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Mail className="h-5 w-5" /></div>
                        <div>
                            <h4 className="font-semibold">Email</h4>
                            <p className="text-sm text-muted-foreground">Escríbanos para consultas detalladas.</p>
                            <a href="mailto:contacto@dconpardo.com" className="text-accent hover:underline break-all">contacto@dconpardo.com</a>
                        </div>
                    </li>
                     <li className="flex items-start gap-4">
                        <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><MessageSquare className="h-5 w-5" /></div>
                        <div>
                            <h4 className="font-semibold">WhatsApp</h4>
                            <p className="text-sm text-muted-foreground">Para una respuesta más rápida.</p>
                            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">+1 (234) 567-890</a>
                        </div>
                    </li>
                     <li className="flex items-start gap-4">
                        <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Phone className="h-5 w-5" /></div>
                        <div>
                            <h4 className="font-semibold">Teléfono</h4>
                            <p className="text-sm text-muted-foreground">Llámenos en horario de oficina.</p>
                            <a href="tel:+1234567890" className="text-accent hover:underline">+1 (234) 567-890</a>
                        </div>
                    </li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
