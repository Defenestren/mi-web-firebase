import { Button } from "@/components/ui/button";
import type { Metadata } from 'next';
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Coffee } from "lucide-react";

export const metadata: Metadata = {
  title: 'Sobre Marcial Godes | Bravemark IA',
  description: 'Conoce a Marcial Godes, consultor fundador de Bravemark. Experto en marketing digital y aplicación práctica de IA para negocios pequeños y medianos.',
};

export default function AboutPage() {
  const marcialImage = PlaceHolderImages.find(p => p.id === "marcial-godes");

  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2 relative aspect-square">
          {marcialImage && (
            <Image
              src={marcialImage.imageUrl}
              alt={marcialImage.description}
              data-ai-hint={marcialImage.imageHint}
              fill
              className="rounded-lg object-cover shadow-xl"
            />
          )}
        </div>
        <div className="md:col-span-3 space-y-6">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl">
            Marcial Godes: El conocimiento experto para un crecimiento real.
          </h1>
          <h2 className="font-headline text-2xl font-semibold text-foreground/80">
            Mi filosofía: El buen marketing siempre ha sido práctico. La IA solo lo hace más eficiente.
          </h2>
          <div className="space-y-4 text-foreground/90">
            <p>
              Mi nombre es Marcial Godes, y fundé Bravemark porque me frustra ver a PYMES con grandes productos que fracasan en el digital por la complejidad y el humo. Soy de la vieja escuela en el sentido de que creo en los resultados medibles y los métodos probados, pero utilizo las herramientas más punteras de IA para conseguir esos resultados de forma más rápida y económica.
            </p>
            <p>
              No soy un influencer de IA; soy un consultor que valora el tiempo y el dinero. Mi objetivo es que dejes de depender de mí y de herramientas complejas, y que tengas un sistema de ventas que funcione solo, basado en la claridad y la práctica.
            </p>
          </div>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/contacto">
              <Coffee className="mr-2 h-5 w-5" />
              Hablemos de tu negocio (Te invito a un café online)
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
