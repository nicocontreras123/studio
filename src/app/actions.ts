'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'El nombre debe tener al menos 2 caracteres.' }),
  company: z.string().optional(),
  email: z.string().email({ message: 'Por favor, ingrese un email válido.' }),
  phone: z.string().optional(),
  requestType: z.string({ required_error: 'Debe seleccionar un tipo de solicitud.' }),
  message: z.string().min(10, { message: 'El mensaje debe tener al menos 10 caracteres.' }),
});

export async function submitContactForm(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const validatedFields = contactSchema.safeParse(rawData);

  if (!validatedFields.success) {
    console.error('Validation errors:', validatedFields.error.flatten().fieldErrors);
    return {
      message: 'Por favor, revise los datos del formulario. Hay campos con errores.',
      success: false,
    };
  }

  try {
    // This is where you would send the data to a database like Firestore
    // Example: await db.collection('contacts').add(validatedFields.data);
    console.log('Form data successfully validated and ready for submission:', validatedFields.data);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

  } catch (error) {
    console.error('Database submission error:', error);
    return {
      message: 'Ocurrió un error inesperado al enviar el formulario. Por favor, intente de nuevo más tarde.',
      success: false,
    };
  }

  return {
    message: '¡Gracias por contactarnos! Su mensaje ha sido enviado con éxito y nos pondremos en contacto con usted en breve.',
    success: true,
  };
}
