'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm, type ContactFormState } from '@/lib/actions';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { motion } from 'framer-motion';
import { useFormStatus } from 'react-dom';
import { useTranslation } from 'react-i18next';


const initialState: ContactFormState = {
  message: '',
  errors: {},
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useTranslation();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {t('contact.button')}
    </Button>
  );
}

export function ContactSection() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
    const { ref, controls } = useScrollAnimation();
    const { t } = useTranslation();


  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: t('contact.toast.successTitle'),
          description: t(state.message),
        });
        formRef.current?.reset();
      } else {
        toast({
          title: t('contact.toast.errorTitle'),
          description: t(state.message),
          variant: 'destructive',
        });
      }
    }
  }, [state, toast, t]);

  return (
    <motion.section
      ref={ref}
      id="contact"
      className="w-full scroll-mt-20 py-16 md:py-24 lg:py-32"
      initial="hidden"
      animate={controls}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 50 },
      }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              {t('contact.title')}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {t('contact.description')}
            </p>
        </div>
        <div className="mx-auto max-w-xl mt-8">
            <form ref={formRef} action={formAction} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('contact.nameLabel')}</Label>
                  <Input id="name" name="name" placeholder={t('contact.namePlaceholder')} required />
                  {state.errors?.name && (
                    <p className="text-sm text-destructive">
                      {t(state.errors.name[0])}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('contact.emailLabel')}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t('contact.emailPlaceholder')}
                    required
                  />
                  {state.errors?.email && (
                    <p className="text-sm text-destructive">
                      {t(state.errors.email[0])}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{t('contact.messageLabel')}</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder={t('contact.messagePlaceholder')}
                  required
                  minLength={10}
                />
                {state.errors?.message && (
                  <p className="text-sm text-destructive">
                    {t(state.errors.message[0])}
                  </p>
                )}
              </div>
              <SubmitButton />
            </form>
        </div>
      </div>
    </motion.section>
  );
}
