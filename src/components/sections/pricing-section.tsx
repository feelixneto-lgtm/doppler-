// Estrutura baseada em "Pricing Section 1" (shadcnstore) do 21st.dev:
// https://21st.dev/@shadcnstore/components/pricing-section-1
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { course, planUrl, plans, venue } from "@/content"
import { cn } from "@/lib/utils"

export function PricingSection() {
  return (
    <section className="scroll-mt-20 py-24" id="investimento">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="mb-12 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">Investimento</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">Escolha como quer aprender</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Três formas de aprender, do conteúdo online à prática em pacientes reais. Vagas presenciais limitadas.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((tier) => (
            <Card
              key={tier.id}
              className={cn("flex flex-col overflow-hidden", tier.popular && "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary")}
            >
              <CardHeader className="p-7">
                <div className="h-6">{tier.popular ? <Badge className="whitespace-nowrap">Mais completo</Badge> : null}</div>
                <CardTitle className="text-xl font-bold leading-tight lg:min-h-[2.5em]">{tier.name}</CardTitle>
                <p className="text-sm text-muted-foreground lg:min-h-[2.5rem]">{tier.description}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col px-7">
                <div className="mb-7">
                  <span className="text-4xl font-bold tabular-nums lg:text-5xl">{tier.price}</span>
                  <p className="mt-1 text-sm text-muted-foreground">{course.installments}</p>
                </div>
                <ul className="flex flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-7">
                <Button className="w-full" size="lg" variant={tier.popular ? "default" : "outline"} asChild>
                  <a href={planUrl(tier.name)} target={course.checkoutUrl.startsWith("#") ? "_blank" : undefined} rel="noreferrer" aria-label={`Inscrever-se no plano ${tier.name}`}>
                    Quero este plano <ArrowRight aria-hidden />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid gap-4">
        <div className="grid overflow-hidden rounded-2xl border bg-card sm:grid-cols-[minmax(0,320px)_1fr]">
          <img
            src={venue.photo}
            alt={`Fachada do ${venue.name}`}
            width={800}
            height={700}
            loading="lazy"
            className="aspect-[8/7] h-full w-full object-cover"
          />
          <div className="flex flex-col justify-center gap-2 p-7">
            <p className="flex items-center gap-2 text-sm font-semibold text-arterial">
              <MapPin className="size-4" aria-hidden /> Local das aulas presenciais e práticas
            </p>
            <h3 className="font-display text-3xl font-semibold tracking-tight">{venue.name}</h3>
            <p className="text-muted-foreground">{venue.street}<br />{venue.city}</p>
            <a href={venue.mapUrl} target="_blank" rel="noreferrer" className="mt-1 font-semibold text-primary underline-offset-4 hover:underline">
              Ver no mapa
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border bg-card p-5">
          <ShieldCheck className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Garantia de 7 dias.</strong> Se o curso não for para você, peça o
            reembolso integral em até 7 dias após a compra, sem precisar justificar.
          </p>
        </div>
        </div>
      </div>
    </section>
  )
}
