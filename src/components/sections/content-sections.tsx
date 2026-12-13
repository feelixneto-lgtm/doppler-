import type { ReactNode } from "react"
import { motion } from "framer-motion"
import {
  Activity,
  Baby,
  Brain,
  HeartPulse,
  Plus,
  ScanLine,
  Waves,
  Zap,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { course, instructor } from "@/content"

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">{children}</p>
}

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const

// ── Aplicações clínicas ─────────────────────────────────────
const applications = [
  { icon: Brain, title: "AVC e estenose", text: "Identifique estenoses e oclusões extra e intracranianas que mudam a conduta no AVC isquêmico." },
  { icon: Activity, title: "Vasoespasmo pós-HSA", text: "Acompanhe velocidades e o índice de Lindegaard à beira do leito, dia após dia." },
  { icon: Zap, title: "Microembolia", text: "Reconheça sinais microembólicos (HITS) na monitorização de carótidas sintomáticas." },
  { icon: HeartPulse, title: "Shunt direita-esquerda", text: "Realize o teste de microbolhas para investigar forame oval patente." },
  { icon: Baby, title: "Anemia falciforme", text: "Aplique o protocolo de rastreamento do risco de AVC em crianças com doença falciforme." },
  { icon: ScanLine, title: "Parada circulatória cerebral", text: "Entenda os padrões espectrais usados como exame complementar na morte encefálica." },
]

export function ApplicationsSection() {
  return (
    <section className="scroll-mt-20 py-24" id="curso">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div {...reveal} className="max-w-2xl">
          <Eyebrow>Por que dominar o Doppler</Eyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">
            Um exame à beira do leito que responde perguntas urgentes
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Não invasivo, repetível e em tempo real. Bem executado, o Doppler neurovascular entra direto na decisão
            clínica.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {applications.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-card p-7">
              <Icon className="size-6 text-arterial" aria-hidden />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Conteúdo programático ───────────────────────────────────
const modules = [
  { title: "Física e ajustes do aparelho", topics: ["Efeito Doppler e ângulo de insonação", "PRF, aliasing, ganho e filtro de parede", "Doppler colorido, power e pulsado"] },
  { title: "Anatomia neurovascular", topics: ["Arco aórtico, carótidas e vertebrais", "Polígono de Willis e circulação colateral", "Variantes anatômicas que confundem o exame"] },
  { title: "Doppler de carótidas", topics: ["Técnica e protocolo de varredura", "Espessura médio-intimal e caracterização de placa", "Graduação de estenose, oclusão e dissecção"] },
  { title: "Doppler de vertebrais", topics: ["Segmentos V0 a V4", "Hipoplasia, estenose e oclusão", "Roubo da subclávia: do pré-roubo ao fluxo invertido"] },
  { title: "Doppler transcraniano: técnica", topics: ["Janelas temporal, transorbitária e suboccipital", "Identificação das artérias por profundidade e direção", "Velocidades, índice de pulsatilidade e valores normais"] },
  { title: "Doppler transcraniano: aplicações", topics: ["Vasoespasmo, estenose intracraniana e reatividade vasomotora", "Microembolia e teste de microbolhas", "Anemia falciforme e parada circulatória cerebral"] },
  { title: "Laudo e casos clínicos", topics: ["Como estruturar um laudo claro", "Armadilhas e artefatos frequentes", "Discussão de casos reais, do normal ao complexo"] },
]

export function CurriculumSection() {
  return (
    <section className="scroll-mt-20 border-y bg-card py-24" id="conteudo">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div {...reveal} className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Conteúdo programático</Eyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">Da física ao laudo, em {course.modulesCount} módulos</h2>
          <p className="mt-5 text-muted-foreground">
            Uma sequência pensada para quem está começando e para quem já faz o exame, mas quer segurança na
            interpretação.
          </p>
          <p className="mt-6 inline-flex rounded-full bg-secondary px-4 py-2 text-sm font-medium">{course.format}</p>
        </motion.div>

        <ol className="divide-y border-y">
          {modules.map((m, i) => (
            <li key={m.title}>
              <details className="group py-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-sm text-primary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-lg font-semibold">{m.title}</span>
                  <Plus className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <ul className="mt-4 space-y-2 pl-10">
                  {m.topics.map((t) => (
                    <li key={t} className="flex gap-3 text-muted-foreground">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-arterial" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ── Critérios na prática ────────────────────────────────────
const criteria = [
  { value: "≥ 230 cm/s", label: "VPS na carótida interna", meaning: "sugere estenose ≥ 70% (consenso SRU)" },
  { value: "> 3", label: "Índice de Lindegaard", meaning: "favorece vasoespasmo sobre hiperfluxo após HSA" },
  { value: "≥ 200 cm/s", label: "Velocidade média máxima (TAMMV)", meaning: "exame anormal no rastreamento da anemia falciforme" },
]

export function CriteriaSection() {
  return (
    <section className="bg-ink py-24 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div {...reveal} className="max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-signal">O que você vai dominar</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">Números que precisam estar na ponta da língua</h2>
          <p className="mt-5 text-lg text-white/65">
            E, mais importante, saber quando eles enganam: ângulo, hiperfluxo, colaterais e condições sistêmicas.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {criteria.map((c) => (
            <div key={c.label} className="rounded-2xl border border-white/10 bg-ink-soft p-7">
              <Waves className="size-5 text-venous" aria-hidden />
              <p className="mt-6 font-mono text-4xl text-signal tabular-nums">{c.value}</p>
              <p className="mt-3 font-semibold">{c.label}</p>
              <p className="mt-1 text-sm text-white/60">{c.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Para quem é ─────────────────────────────────────────────
const audience = [
  "Neurologistas e residentes de neurologia",
  "Radiologistas e ultrassonografistas",
  "Cirurgiões vasculares e angiologistas",
  "Intensivistas e neurointensivistas",
  "Neurocirurgiões",
  "Médicos que querem começar a fazer o exame",
]

export function AudienceSection() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <motion.div {...reveal}>
          <Eyebrow>Para quem é</Eyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">Feito para médicos que querem fazer e laudar o exame</h2>
          <p className="mt-5 text-muted-foreground">
            Não é preciso experiência prévia com Doppler. É preciso vontade de praticar: o curso foi desenhado para
            você sair fazendo o exame com método.
          </p>
        </motion.div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {audience.map((a) => (
            <li key={a} className="rounded-xl border bg-card px-5 py-4 text-sm font-medium">{a}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ── Instrutor ───────────────────────────────────────────────
export function InstructorSection() {
  return (
    <section className="scroll-mt-20 border-y bg-card py-24" id="instrutor">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[300px_1fr]">
        <img
          src={instructor.photo}
          alt={`Foto de ${instructor.name}`}
          width={640}
          height={800}
          loading="lazy"
          className="aspect-[4/5] w-full max-w-[300px] rounded-2xl bg-ink object-cover"
        />
        <motion.div {...reveal}>
          <Eyebrow>Quem ensina</Eyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight">{instructor.name}</h2>
          <p className="mt-1 text-muted-foreground">{instructor.title}</p>
          <dl className="mt-5 flex flex-wrap gap-2">
            {instructor.registrations.map(([k, v]) => (
              <div key={v} className="rounded-full border bg-background px-3.5 py-1.5 text-sm">
                <dt className="inline font-medium">{k}</dt> <dd className="inline tabular-nums text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 leading-relaxed">{instructor.bio}</p>
          <ul className="mt-6 space-y-2">
            {instructor.credentials.map((c) => (
              <li key={c} className="flex gap-3 text-sm text-muted-foreground">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-arterial" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

// ── FAQ ─────────────────────────────────────────────────────
const faqs = [
  { q: "Preciso ter experiência com ultrassom?", a: "Não. O curso começa pela física e pelos ajustes do aparelho. Quem já faz o exame aproveita os módulos de aplicações, armadilhas e casos." },
  { q: "Como funciona a parte prática?", a: "No plano Teórico + Presencial há um dia inteiro de aula com o professor no Hospital São Lucas, em Campo Largo (PR), com data a confirmar, para aprender a ajustar e usar o aparelho. No plano Teórico + Presencial + Prático você também realiza 10 exames em pacientes reais no próprio hospital (Doppler transcraniano, carótidas e vertebrais) com o professor ao seu lado." },
  { q: "Por quanto tempo terei acesso às aulas?", a: "O acesso às aulas gravadas é de 12 meses a partir da compra, para assistir quantas vezes quiser." },
  { q: "Recebo certificado?", a: "Sim. Ao concluir o curso você recebe certificado com a carga horária correspondente ao plano escolhido." },
  { q: "Posso parcelar?", a: "Sim, em até 6 vezes no cartão de crédito." },
  { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia após a compra para pedir reembolso integral." },
]

export function FaqSection() {
  return (
    <section className="scroll-mt-20 py-24" id="faq">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight">Perguntas e respostas</h2>
        </div>
        <div className="mt-12 divide-y rounded-2xl border bg-card">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA final ───────────────────────────────────────────────
export function FinalCta() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center text-white sm:px-16">
        <h2 className="font-display text-4xl font-semibold tracking-tight lg:text-5xl">
          Sua próxima janela temporal
          <br className="hidden sm:block" /> pode ser a mais fácil que você já encontrou
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/65">{course.turma} · {course.startDate}. Vagas presenciais limitadas.</p>
        <Button size="lg" variant="signal" className="mt-9" asChild>
          <a href={course.checkoutUrl}>Garantir minha vaga</a>
        </Button>
      </div>
    </section>
  )
}
