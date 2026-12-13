import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { course, instructor } from "@/content"

const h2 = "display text-[2.6rem] sm:text-5xl lg:text-6xl"

// ── Aplicações clínicas ─────────────────────────────────────
const applications = [
  { title: "AVC e estenose", text: "Identifique estenoses e oclusões extra e intracranianas que mudam a conduta no AVC isquêmico." },
  { title: "Vasoespasmo pós-HSA", text: "Acompanhe velocidades e o índice de Lindegaard à beira do leito, dia após dia." },
  { title: "Microembolia", text: "Reconheça sinais microembólicos (HITS) na monitorização de carótidas sintomáticas." },
  { title: "Shunt direita-esquerda", text: "Realize o teste de microbolhas para investigar forame oval patente." },
  { title: "Anemia falciforme", text: "Aplique o protocolo de rastreamento do risco de AVC em crianças com doença falciforme." },
  { title: "Parada circulatória cerebral", text: "Entenda os padrões espectrais usados como exame complementar na morte encefálica." },
]

export function ApplicationsSection() {
  return (
    <section className="scroll-mt-20 py-16 sm:py-24" id="curso">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className={h2}>Um exame à beira do leito que responde perguntas urgentes</h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Não invasivo, repetível e em tempo real. Bem executado, o Doppler neurovascular entra direto na decisão
            clínica.
          </p>
        </div>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {applications.map(({ title, text }) => (
            <div key={title} className="border-t border-ink/15 py-5">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1.5 text-[15px] text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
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
    <section className="scroll-mt-20 bg-white py-16 sm:py-24" id="conteudo">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>Da física ao laudo, em {course.modulesCount} módulos</h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Uma sequência pensada para quem está começando e para quem já faz o exame, mas quer segurança na
            interpretação. {course.format}.
          </p>
        </div>

        <ol className="border-b border-ink/15">
          {modules.map((m, i) => (
            <li key={m.title} className="border-t border-ink/15">
              <details className="group" open={i === 0}>
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-x-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="shrink-0 text-sm text-muted-foreground sm:w-20">Módulo {i + 1}</span>
                    <span className="text-lg font-semibold leading-snug">{m.title}</span>
                  </span>
                  <Plus className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <ul className="space-y-1.5 pb-5 text-muted-foreground sm:pl-[6.25rem]">
                  {m.topics.map((t) => (
                    <li key={t}>{t}</li>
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
  { value: "≥ 230", unit: "cm/s", label: "VPS na carótida interna", meaning: "Sugere estenose ≥ 70% pelo consenso da SRU." },
  { value: "> 3", unit: "", label: "Índice de Lindegaard", meaning: "Favorece vasoespasmo, e não hiperfluxo, após HSA." },
  { value: "≥ 200", unit: "cm/s", label: "Velocidade média máxima (TAMMV)", meaning: "Exame anormal no rastreamento da anemia falciforme." },
]

export function CriteriaSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className={`${h2} max-w-3xl`}>Números que precisam estar na ponta da língua</h2>
        <p className="mt-6 max-w-xl text-muted-foreground">
          E, mais importante, saber quando eles enganam: ângulo de insonação, hiperfluxo, colaterais e condições
          sistêmicas.
        </p>
        <dl className="mt-8 sm:mt-12 border-b border-ink/15">
          {criteria.map((c) => (
            <div key={c.label} className="grid gap-x-8 gap-y-1 border-t border-ink/15 py-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-baseline">
              <dd className="display order-first text-5xl text-arterial tabular-nums sm:text-6xl">
                {c.value}
                {c.unit && <span className="ml-2 text-xl font-semibold text-muted-foreground" style={{ fontStretch: "100%" }}>{c.unit}</span>}
              </dd>
              <div>
                <dt className="text-lg font-semibold">{c.label}</dt>
                <dd className="text-muted-foreground">{c.meaning}</dd>
              </div>
            </div>
          ))}
        </dl>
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
    <section className="bg-gel py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className={h2}>Para médicos que querem fazer e laudar o exame</h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Não é preciso experiência prévia com Doppler. É preciso vontade de praticar: o curso foi desenhado para
            você sair fazendo o exame com método.
          </p>
        </div>
        <ul className="grid gap-x-10 self-end sm:grid-cols-2">
          {audience.map((a) => (
            <li key={a} className="border-t border-ink/15 py-4 font-medium">{a}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ── Instrutor ───────────────────────────────────────────────
export function InstructorSection() {
  return (
    <section className="scroll-mt-20 bg-white py-16 sm:py-24" id="instrutor">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:gap-12 sm:px-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <img
          src={instructor.photo}
          alt={`Foto de ${instructor.name}`}
          width={640}
          height={800}
          loading="lazy"
          className="aspect-square w-full rounded-lg bg-console object-cover object-top sm:aspect-[4/5] sm:max-w-[320px]"
        />
        <div>
          <p className="text-muted-foreground">Quem ensina</p>
          <h2 className="display mt-2 text-5xl sm:text-6xl">{instructor.name}</h2>
          <p className="mt-3 text-lg">{instructor.title}</p>
          <p className="mt-1 text-sm text-muted-foreground tabular-nums">
            {instructor.registrations.map(([k, v]) => `${k} ${v}`).join(", ")}
          </p>
          <p className="mt-6 max-w-2xl">{instructor.bio}</p>
          <ul className="mt-6 max-w-2xl border-b border-ink/15 text-[15px] text-muted-foreground">
            {instructor.credentials.map((c) => (
              <li key={c} className="border-t border-ink/15 py-2.5">{c}</li>
            ))}
          </ul>
        </div>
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
    <section className="scroll-mt-20 py-16 sm:py-24" id="faq">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className={h2}>Perguntas frequentes</h2>
        <div className="border-b border-ink/15">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-ink/15">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-5 text-muted-foreground">{f.a}</p>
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
    <section className="bg-console py-16 sm:py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <h2 className="display max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
            Sua próxima janela temporal pode ser a mais fácil que você já encontrou
          </h2>
          <p className="mt-6 text-white/65">
            {course.turma}, {course.startDate.charAt(0).toLowerCase() + course.startDate.slice(1)}. Vagas presenciais limitadas.
          </p>
        </div>
        <Button size="lg" variant="light" className="w-full sm:w-auto" asChild>
          <a href={course.checkoutUrl}>Ver planos e valores</a>
        </Button>
      </div>
    </section>
  )
}
