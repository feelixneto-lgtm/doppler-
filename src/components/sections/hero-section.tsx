// Ponto de partida: "Hero Section" (UI TripleD) do 21st.dev, redesenhado.
// https://21st.dev/@moumensoliman/components/hero-section-shadcnui
import { motion, type Variants } from "framer-motion"

import { Button } from "@/components/ui/button"
import { course } from "@/content"
import { DopplerSpectrum } from "./doppler-spectrum"

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
}

export function HeroSection() {
  return (
    <section className="bg-console text-white">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:pt-36">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p variants={item} className="text-[15px] text-white/60">
            {course.turma}, {course.startDate.charAt(0).toLowerCase() + course.startDate.slice(1)}
          </motion.p>
          <motion.h1 variants={item} className="display mt-4 max-w-5xl text-[3.3rem] sm:text-7xl lg:text-[6.6rem]">
            Doppler transcraniano, carótidas e vertebrais
          </motion.h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <motion.p variants={item} className="max-w-xl text-lg text-white/75">
              Curso para médicos: do ajuste do aparelho ao laudo. Aprenda a encontrar cada janela, medir as
              velocidades certas e interpretar o que elas significam para o seu paciente.
            </motion.p>
            <motion.div variants={item} className="grid gap-3 sm:flex sm:flex-wrap">
              <Button size="lg" variant="light" asChild>
                <a href={course.checkoutUrl}>Ver planos e valores</a>
              </Button>
              <Button size="lg" variant="outlineLight" asChild>
                <a href="#conteudo">Ver o conteúdo</a>
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <div className="mt-10 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8">
          <DopplerSpectrum />
        </div>
      </div>
    </section>
  )
}
