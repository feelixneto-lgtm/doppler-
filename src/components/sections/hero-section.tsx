// Estrutura baseada em "Hero Section" (UI TripleD) do 21st.dev:
// https://21st.dev/@moumensoliman/components/hero-section-shadcnui
import { motion, type Variants } from "framer-motion"
import { ArrowRight, CalendarDays } from "lucide-react"

import { Button } from "@/components/ui/button"
import { course } from "@/content"
import { DopplerSpectrum } from "./doppler-spectrum"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export function HeroSection() {
  const stats = [
    [course.workload, "de conteúdo"],
    [course.modulesCount, "módulos"],
    ["Hands-on", "no aparelho"],
  ]

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ backgroundImage: "radial-gradient(60% 50% at 80% 30%, #0f4c75 0%, transparent 70%)" }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-40">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/75">
              <CalendarDays className="size-4 text-signal" aria-hidden />
              {course.turma} · {course.startDate}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl"
          >
            Doppler transcraniano,
            <br />
            <span className="text-signal">carótidas e vertebrais</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Do ajuste do aparelho ao laudo: aprenda a encontrar cada janela, medir as velocidades certas e
            interpretar o que elas significam para o seu paciente.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" variant="signal" asChild>
              <a href={course.checkoutUrl}>
                Garantir minha vaga
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button size="lg" variant="ghostDark" asChild>
              <a href="#conteudo">Ver o conteúdo</a>
            </Button>
          </motion.div>

          <motion.dl variants={itemVariants} className="mt-12 flex items-center gap-5 text-sm sm:gap-7 text-white/55">
            {stats.map(([value, label], i) => (
              <div key={label} className="flex items-center gap-5 sm:gap-7">
                {i > 0 && <div className="h-8 w-px bg-white/15" aria-hidden />}
                <div>
                  <dt className="sr-only">{label}</dt>
                  <dd className="whitespace-nowrap text-2xl font-semibold text-white tabular-nums">{value}</dd>
                  <dd>{label}</dd>
                </div>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
        >
          <DopplerSpectrum />
        </motion.div>
      </div>
    </section>
  )
}
