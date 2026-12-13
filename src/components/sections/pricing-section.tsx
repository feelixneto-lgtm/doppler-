// Ponto de partida: "Pricing Section 1" (shadcnstore) do 21st.dev, redesenhado.
// https://21st.dev/@shadcnstore/components/pricing-section-1
import { Button } from "@/components/ui/button"
import { course, planUrl, plans, venue } from "@/content"
import { cn } from "@/lib/utils"

const viaWhatsApp = course.checkoutUrl.startsWith("#")

export function PricingSection() {
  return (
    <section className="scroll-mt-20 py-16 sm:py-24" id="investimento">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end">
          <h2 className="display text-[2.6rem] sm:text-5xl lg:text-6xl">Escolha como quer aprender</h2>
          <p className="max-w-xl text-muted-foreground">
            Do conteúdo online à prática em pacientes reais. Cada plano inclui o anterior. Todos{" "}
            {course.installments.replace(/^ou /, "")}. Vagas presenciais limitadas.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-4 lg:grid-cols-3">
          {plans.map((tier) => {
            const dark = tier.popular
            return (
              <article
                key={tier.id}
                className={cn(
                  "flex flex-col rounded-lg p-6 sm:p-7",
                  dark ? "bg-console text-white" : "border border-ink/15 bg-white",
                )}
              >
                <p className={cn("text-sm", dark ? "text-[#7fb2f0]" : "text-muted-foreground")}>
                  {dark ? "Mais completo" : tier.id === "online" ? "Só teoria" : "Teoria e aula presencial"}
                </p>
                <h3 className="mt-1 text-xl font-semibold leading-tight">{tier.name}</h3>
                <p className={cn("mt-2 text-[15px]", dark ? "text-white/70" : "text-muted-foreground")}>{tier.description}</p>

                <p className="display mt-5 text-[3.4rem] tabular-nums sm:text-6xl">{tier.price}</p>
                <p className={cn("mt-1 text-sm", dark ? "text-white/60" : "text-muted-foreground")}>{course.installments}</p>

                <ul className={cn("mt-6 flex-1 border-b text-[15px]", dark ? "border-white/15" : "border-ink/15")}>
                  {tier.features.map((feature) => (
                    <li key={feature} className={cn("border-t py-2.5", dark ? "border-white/15" : "border-ink/15")}>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="mt-7 w-full" size="lg" variant={dark ? "light" : "outline"} asChild>
                  <a href={planUrl(tier.name)} target={viaWhatsApp ? "_blank" : undefined} rel="noreferrer">
                    {viaWhatsApp ? "Reservar pelo WhatsApp" : `Comprar plano ${tier.name}`}
                  </a>
                </Button>
              </article>
            )
          })}
        </div>

        <div className="mt-4 grid overflow-hidden rounded-lg border border-ink/15 bg-white sm:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          <img
            src={venue.photo}
            alt={`Fachada do ${venue.name}`}
            width={800}
            height={700}
            loading="lazy"
            className="aspect-[8/7] h-full w-full object-cover"
          />
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="text-sm text-muted-foreground">Aulas presenciais e práticas</p>
            <h3 className="display mt-1 text-4xl sm:text-5xl">{venue.name}</h3>
            <p className="mt-3 text-muted-foreground">
              {venue.street}
              <br />
              {venue.city}
            </p>
            <a href={venue.mapUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center self-start font-semibold text-primary underline underline-offset-4 hover:no-underline">
              Ver no mapa
            </a>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-[15px] text-muted-foreground">
          <strong className="text-foreground">Garantia de 7 dias.</strong> Se o curso não for para você, peça o
          reembolso integral em até 7 dias após a compra, sem precisar justificar.
        </p>
      </div>
    </section>
  )
}
