'use server';

import { z } from 'zod';
import { Resend } from 'resend';
import { ContactFormEmail } from '@/components/emails/contact-form-email';
import React from 'react';


const contactSchema = z.object({
  name: z.string().min(2, { message: 'contact.validation.nameRequired' }),
  email: z.string().email({ message: 'contact.validation.emailInvalid' }),
  message: z
    .string()
    .min(10, { message: 'contact.validation.messageTooShort' }),
});

export type ContactFormState = {
  message: string;
  success: boolean;
  errors: { name?: string[]; email?: string[]; message?: string[] };
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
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

  const { name, email, message } = validatedFields.data;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured');
    return { message: 'contact.toast.errorDescription', success: false, errors: {} };
  }
  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact Form <onboarding@resend.dev>',
      to: ['milytongo@gmail.com'], // Your email here
      subject: `New message from ${name} via your portfolio`,
      reply_to: email,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: email,
        senderName: name,
      }),
    });

    if (error) {
      console.error('Resend error:', error);
      return {
        message: 'contact.toast.errorDescription',
        success: false,
        errors: {},
      };
    }

    return {
      message: 'contact.toast.successDescription',
      success: true,
      errors: {},
    };
  } catch (exception) {
    console.error('Exception sending email:', exception);
    return {
      message: 'contact.toast.errorDescription',
      success: false,
      errors: {},
    };
  }
}
