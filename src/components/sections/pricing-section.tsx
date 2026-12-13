// Estrutura baseada em "Pricing Section 1" (shadcnstore) do 21st.dev:
// https://21st.dev/@shadcnstore/components/pricing-section-1
import { ArrowRight, Check, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { course, plans } from "@/content"
import { cn } from "@/lib/utils"

export function PricingSection() {
  return (
    <section className="scroll-mt-20 py-24" id="investimento">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <header className="mb-12 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">Investimento</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">Escolha como quer aprender</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Vagas do hands-on são limitadas para garantir tempo de aparelho para cada aluno.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {plans.map((tier) => (
            <Card
              key={tier.id}
              className={cn("flex flex-col overflow-hidden", tier.popular && "border-primary shadow-xl shadow-primary/10 ring-1 ring-primary")}
            >
              <CardHeader className="p-7">
                <div className="flex items-center justify-between gap-4">
                  <CardTitle className="text-xl font-bold lg:text-2xl">{tier.name}</CardTitle>
                  {tier.popular ? <Badge>Mais completo</Badge> : null}
                </div>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col px-7">
                <div className="mb-7">
                  <span className="text-4xl font-bold tabular-nums lg:text-5xl">{tier.price}</span>
                  <p className="mt-1 text-sm text-muted-foreground">{tier.installments}</p>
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
                  <a href={course.checkoutUrl} aria-label={`Inscrever-se no plano ${tier.name}`}>
                    Quero este plano <ArrowRight aria-hidden />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-xl items-start gap-3 rounded-2xl border bg-card p-5">
          <ShieldCheck className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Garantia de 7 dias.</strong> Se o curso não for para você, peça o
            reembolso integral em até 7 dias após a compra, sem precisar justificar.
          </p>
        </div>
      </div>
    </section>
  )
}
