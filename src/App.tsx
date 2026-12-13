import { MessageCircle } from "lucide-react"

import {
  ApplicationsSection,
  AudienceSection,
  CriteriaSection,
  CurriculumSection,
  FaqSection,
  FinalCta,
  InstructorSection,
} from "@/components/sections/content-sections"
import { GroupSection } from "@/components/sections/group-section"
import { HeroSection } from "@/components/sections/hero-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { Button } from "@/components/ui/button"
import { course, instructor } from "@/content"

const nav = [
  ["O curso", "#curso"],
  ["Conteúdo", "#conteudo"],
  ["Instrutor", "#instrutor"],
  ["Investimento", "#investimento"],
  ["Grupo gratuito", "#grupo"],
  ["FAQ", "#faq"],
]

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5 font-semibold">
          <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
            <rect width="32" height="32" rx="8" fill="#0e2234" />
            <path d="M4 20h5l3-11 4 15 3-9 2 5h7" fill="none" stroke="#5fe0c8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {course.brand}
        </a>
        <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex" aria-label="Principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="transition-colors hover:text-white">{label}</a>
          ))}
        </nav>
        <Button size="sm" variant="signal" asChild>
          <a href={course.checkoutUrl}>Garantir vaga</a>
        </Button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {course.brand}. Todos os direitos reservados.</p>
        <p className="max-w-md sm:text-right">Responsável: {instructor.name} · {instructor.registrations.map(([k, v]) => `${k} ${v}`).join(" · ")}. Curso destinado a médicos; o conteúdo é educacional e não substitui o julgamento clínico.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ApplicationsSection />
        <CurriculumSection />
        <CriteriaSection />
        <AudienceSection />
        <InstructorSection />
        <PricingSection />
        <GroupSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
      {course.whatsapp && (
        <a
          href={`https://wa.me/${course.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
          aria-label="Falar no WhatsApp"
        >
          <MessageCircle className="size-6" />
        </a>
      )}
    </>
  )
}
