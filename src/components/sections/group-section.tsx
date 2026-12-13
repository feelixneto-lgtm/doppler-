import { motion } from "framer-motion"
import { ArrowRight, FileText, Lightbulb, Radio } from "lucide-react"

import { Button } from "@/components/ui/button"
import { groupLink } from "@/content"

const perks = [
  { icon: FileText, title: "Materiais de estudo", text: "Conteúdos de apoio sobre Doppler transcraniano, carótidas e vertebrais." },
  { icon: Lightbulb, title: "Dicas do professor", text: "Ajustes de aparelho, janelas difíceis e armadilhas que aparecem no dia a dia." },
  { icon: Radio, title: "Aulas ao vivo gratuitas", text: "Encontros online abertos ao grupo, com espaço para tirar dúvidas." },
]

export function GroupSection() {
  return (
    <section className="scroll-mt-20 bg-primary py-24 text-white" id="grupo">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm font-semibold text-signal">Grupo gratuito</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">
            Entre no grupo de interessados e comece a aprender agora
          </h2>
          <p className="mt-5 max-w-lg text-lg text-white/75">
            Ainda decidindo? Participe sem custo: você recebe materiais, dicas do professor e convites para aulas
            ao vivo gratuitas antes da abertura da turma.
          </p>
          <Button size="lg" variant="signal" className="mt-9" asChild>
            <a href={groupLink()} target="_blank" rel="noreferrer">
              Quero entrar no grupo
              <ArrowRight aria-hidden />
            </a>
          </Button>
          <p className="mt-3 text-sm text-white/60">Gratuito. Você pode sair quando quiser.</p>
        </motion.div>

        <ul className="grid gap-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-signal text-ink">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
