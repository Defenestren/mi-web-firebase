import type { Metadata } from 'next';
import { ContactForm } from './contact-form';

export const metadata: Metadata = {
  title: 'Contacto | Bravemark IA',
  description: 'Contacta con Bravemark para una sesión estratégica gratuita. Descubre cómo la consultoría IA puede transformar tu PYME.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Contacta con Bravemark
        </h1>
        <p className="mt-4 text-lg text-foreground/80">
          Completa el formulario para agendar tu Sesión Estratégica Gratuita. Analizaremos tu negocio y te daremos los primeros pasos para implementar la IA de forma práctica.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-xl">
        <ContactForm />
      </div>
    </div>
  );
}
