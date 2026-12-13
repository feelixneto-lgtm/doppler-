import { Button } from "@/components/ui/button"
import { groupLink } from "@/content"

const perks = [
  { title: "Materiais de estudo", text: "Conteúdos de apoio sobre Doppler transcraniano, carótidas e vertebrais." },
  { title: "Dicas do professor", text: "Ajustes de aparelho, janelas difíceis e armadilhas que aparecem no dia a dia." },
  { title: "Aulas ao vivo gratuitas", text: "Encontros online abertos ao grupo, com espaço para tirar dúvidas." },
]

export function GroupSection() {
  return (
    <section className="scroll-mt-20 bg-venous py-16 sm:py-24 text-white" id="grupo">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className="display text-[2.6rem] sm:text-5xl lg:text-6xl">Ainda decidindo? Entre no grupo gratuito</h2>
          <p className="mt-6 max-w-md text-white/80">
            Participe sem custo e receba conteúdo do professor antes da abertura da turma. Você pode sair quando
            quiser.
          </p>
          <Button size="lg" variant="light" className="mt-8 w-full sm:w-auto" asChild>
            <a href={groupLink()} target="_blank" rel="noreferrer">
              Entrar no grupo do WhatsApp
            </a>
          </Button>
        </div>

        <dl className="self-end border-b border-white/25">
          {perks.map(({ title, text }) => (
            <div key={title} className="grid gap-x-8 gap-y-1 border-t border-white/25 py-5 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
              <dt className="text-lg font-semibold">{title}</dt>
              <dd className="text-white/80">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
