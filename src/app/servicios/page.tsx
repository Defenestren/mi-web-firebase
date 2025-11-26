import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Bot, Users } from "lucide-react";
import type { Metadata } from 'next';
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Servicios de Consultoría IA | Bravemark',
  description: 'Descubre nuestros services de consultoría IA: Estrategia, implementación de herramientas de automatización de marketing y formación práctica para tu equipo. Foco en ventas.',
};

const services = [
    {
        icon: <BrainCircuit className="h-10 w-10 text-primary" />,
        title: "1. Estrategia Digital Sólida y con IA.",
        description: "Analizamos el modelo de negocio que ya funciona y lo potenciamos. Definimos qué parte de tu marketing y tus procesos de venta es repetible y puede ser asumido por la IA para que el humano se dedique a lo que de verdad importa: la relación con el cliente y la creatividad."
    },
    {
        icon: <Bot className="h-10 w-10 text-primary" />,
        title: "2. Automatización de Marketing y Procesos (Configuración).",
        description: "¿Tienes ya una idea? La ejecutamos. Nos centramos en herramientas SaaS probadas que se ajusten a tu presupuesto (esos 200-400€/mes deben tener un retorno claro). Configuramos embudos de venta, automatización de emails, chatbots de cualificación y gestión de anuncios."
    },
    {
        icon: <Users className="h-10 w-10 text-primary" />,
        title: "3. Formación de Equipo y Seguimiento Trimestral.",
        description: "Te enseñamos a usar estas herramientas de forma autónoma. Ofrecemos sesiones de formación grupal online y un seguimiento trimestral para ajustar la estrategia y que no te quedes obsoleto. El conocimiento experto, directo y sin filtros."
    }
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Tu Hoja de Ruta IA: Estrategia Clara, Resultados Crecientes.
        </h1>
        <h2 className="mt-4 text-lg text-foreground/80">
          De la estrategia a la implementación: Te acompañamos en cada paso para asegurar que la IA trabaje para ti, no al revés.
        </h2>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-1 lg:grid-cols-3">
        {services.map((service) => (
            <Card key={service.title} className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="items-center">
                    <div className="rounded-full bg-primary/10 p-4">
                        {service.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-foreground/80">{service.description}</p>
                </CardContent>
            </Card>
        ))}
      </div>

      <div className="mt-20 text-center">
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/contacto">
            Quiero un Plan de Acción a Medida (Sin Compromiso)
          </Link>
        </Button>
      </div>
    </div>
  );
}
