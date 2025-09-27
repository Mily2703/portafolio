'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'contact.validation.nameRequired' }),
  email: z.string().email({ message: 'contact.validation.emailInvalid' }),
  message: z
    .string()
    .min(10, { message: 'contact.validation.messageTooShort' }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'contact.validation.fixErrors',
      success: false,
    };
  }

  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just log it and return a success message.
  console.log('Contact form submitted:');
  console.log(validatedFields.data);

  return {
    message: 'contact.toast.successDescription',
    success: true,
    errors: {},
  };
}
