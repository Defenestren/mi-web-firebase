import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Metadata } from 'next';
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata: Metadata = {
  title: 'Casos de Éxito | Bravemark IA',
  description: 'Casos de éxito de Bravemark: Vea cómo hemos ayudado a PYMES a optimizar procesos, automatizar marketing y aumentar ventas con IA.',
};

const caseStudies = [
  {
    id: "1",
    title: "E-commerce de Moda: Automatización de Campañas",
    description: "Implementamos un sistema de email marketing automatizado y retargeting con IA que personalizó las ofertas para cada cliente.",
    metric: "+150% de Ventas",
    metricDescription: "en el primer trimestre.",
    image: PlaceHolderImages.find(p => p.id === "case-study-1"),
  },
  {
    id: "2",
    title: "Servicio Local: Cualificación de Leads",
    description: "Se configuró un chatbot con IA para cualificar a los visitantes web, agendando solo reuniones con clientes potenciales de alto valor.",
    metric: "40% Reducción de Coste",
    metricDescription: "por lead cualificado.",
    image: PlaceHolderImages.find(p => p.id === "case-study-2"),
  },
  {
    id: "3",
    title: "Consultora B2B: Optimización de Procesos",
    description: "Automatizamos la generación de informes y el seguimiento de proyectos, liberando al equipo para centrarse en tareas estratégicas.",
    metric: "+20 horas/semana",
    metricDescription: "ahorradas por el equipo directivo.",
    image: PlaceHolderImages.find(p => p.id === "case-study-3"),
  }
];

export default function SuccessStoriesPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Resultados Reales para Negocios Reales
        </h1>
        <p className="mt-4 text-lg text-foreground/80">
          No creemos en promesas vacías. Estos son algunos ejemplos del impacto medible que hemos generado para nuestros clientes.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Card key={study.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            {study.image && (
              <div className="aspect-video relative">
                <Image
                  src={study.image.imageUrl}
                  alt={study.image.description}
                  data-ai-hint={study.image.imageHint}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-headline">{study.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/80">{study.description}</p>
            </CardContent>
            <CardFooter className="bg-secondary/50 dark:bg-secondary/20 p-6">
              <div className="text-center w-full">
                <p className="text-3xl font-bold text-accent">{study.metric}</p>
                <p className="text-sm text-foreground/70">{study.metricDescription}</p>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
