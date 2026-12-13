import { useEffect, useState } from "react"
import { Menu, MessageCircle, X } from "lucide-react"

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
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-console/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#" className="flex min-h-11 items-center gap-2.5 font-semibold">
          <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
            <rect width="32" height="32" rx="6" fill="#1e5ebe" />
            <path d="M4 20h5l3-11 4 15 3-9 2 5h7" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {course.brand}
        </a>
        <nav className="hidden items-center gap-7 text-sm text-white/70 lg:flex" aria-label="Principal">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="transition-colors hover:text-white">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="light" className="hidden sm:inline-flex" asChild>
            <a href={course.checkoutUrl}>Planos</a>
          </Button>
          <button
            type="button"
            className="-mr-2 flex size-11 items-center justify-center rounded-md hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="border-t border-white/10 px-5 pb-6 pt-2 sm:px-8 lg:hidden">
          <ul>
            {nav.map(([label, href]) => (
              <li key={href} className="border-b border-white/10">
                <a href={href} onClick={() => setOpen(false)} className="flex min-h-13 items-center text-lg">{label}</a>
              </li>
            ))}
          </ul>
          <Button size="lg" variant="light" className="mt-5 w-full" asChild>
            <a href={course.checkoutUrl} onClick={() => setOpen(false)}>Ver planos e valores</a>
          </Button>
        </nav>
      )}
    </header>
  )
}

// Botão flutuante do WhatsApp: aparece só depois do topo, para não cobrir o espectro
function WhatsAppFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  if (!course.whatsapp) return null
  return (
    <a
      href={`https://wa.me/${course.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex size-13 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_6px_20px_rgba(10,23,35,.3)] transition-[opacity,transform] duration-300 ease-out sm:right-6 sm:size-14 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  )
}

function Footer() {
  return (
    <footer className="border-t py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {course.brand}. Todos os direitos reservados.</p>
        <p className="max-w-md sm:text-right">Responsável: {instructor.name}, {instructor.registrations.map(([k, v]) => `${k} ${v}`).join(", ")}. Curso destinado a médicos; o conteúdo é educacional e não substitui o julgamento clínico.</p>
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
      <WhatsAppFloat />
    </>
  )
}
