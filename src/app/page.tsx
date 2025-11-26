import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Rocket, BarChart, Workflow, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="w-full bg-primary/5 dark:bg-primary/10">
        <div className="container mx-auto grid items-center gap-6 px-4 py-20 text-center md:py-32 lg:grid-cols-2 lg:text-left">
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
              Deja de perder ventas en el digital. Implementamos la IA que funciona en tu PYME.
            </h1>
            <h2 className="max-w-[700px] text-lg text-foreground/80 md:text-xl lg:mx-0">
              La consultoría práctica que optimiza tus procesos y dispara tus ventas con marketing digital potenciado por Inteligencia Artificial. Métodos claros y resultados medibles.
            </h2>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contacto">
                  <Rocket className="mr-2 h-5 w-5" />
                  Agenda tu Sesión Estratégica Gratuita
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden h-full w-full items-center justify-center lg:flex">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="h-72 w-72 rounded-full bg-primary/10 blur-3xl"></div>
                <div className="h-48 w-48 rounded-full bg-accent/20 blur-3xl absolute bottom-0 right-0"></div>
             </div>
             <Rocket className="relative h-48 w-48 text-primary opacity-20"/>
          </div>
        </div>
      </section>
      
      {/* Problem Section */}
      <section className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl space-y-4">
            <h3 className="font-headline text-3xl font-bold tracking-tight text-primary">¿Sientes que tu marketing digital es una caja negra?</h3>
            <p className="text-foreground/80 md:text-lg">
              Los métodos complejos y las agencias con grandes equipos no son para ti. Necesitas claridad, práctica y saber dónde va cada euro. Olvídate de informes vacíos y empieza a ver resultados de verdad con herramientas de IA sencillas y potentes.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="w-full bg-secondary/50 dark:bg-secondary/20 py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Bravemark: IA práctica para la PYME y el autónomo digital.</h2>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center gap-4">
                <div className="rounded-full bg-primary/10 p-4 text-primary">
                  <Workflow className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-center">Optimización de Procesos con IA</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-sm text-foreground/80">
                <p>Identificamos tareas repetitivas (emails, atención al cliente) y las automatizamos con herramientas SaaS asequibles. <strong className="block text-foreground mt-2">Resultado: Más tiempo para ti y tu equipo.</strong></p>
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center gap-4">
                <div className="rounded-full bg-primary/10 p-4 text-primary">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-center">Automatización de Marketing y Ventas</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-sm text-foreground/80">
                <p>Configuramos campañas, newsletters y anuncios que se ajustan solas para atraer clientes cualificados. <strong className="block text-foreground mt-2">Resultado: Más leads y mejor conversión.</strong></p>
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center gap-4">
                <div className="rounded-full bg-primary/10 p-4 text-primary">
                  <BarChart className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-center">Resultados Medibles sin Misterios</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-sm text-foreground/80">
                <p>Nuestro método es claro. Verás en qué se invierte y el impacto directo en tu facturación. <strong className="block text-foreground mt-2">Resultado: Rentabilidad asegurada, trimestre a trimestre.</strong></p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/casos-exito">Ver Nuestros Casos de Éxito (Con Números Reales)</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">¿Es Bravemark para ti?</h2>
          </div>
          <div className="mx-auto max-w-3xl">
            <ul className="grid gap-4 text-left text-foreground/80 md:text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <span><strong className="text-foreground">PYMES (5–50 empleados)</strong> cansadas de la complejidad.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <span><strong className="text-foreground">Autónomos digitales</strong> con ecommerce o servicios que necesitan escalar.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <span><strong className="text-foreground">Gerentes</strong> que valoran el método tradicional de hacer las cosas bien y quieren una herramienta que les facilite la vida, no que se la complique.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
