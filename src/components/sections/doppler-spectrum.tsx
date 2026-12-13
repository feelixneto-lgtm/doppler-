import { motion, useReducedMotion } from "framer-motion"

// Onda espectral de baixa resistência (ACM normal): subida sistólica rápida,
// incisura dicrótica e diástole mantida. Os valores exibidos são calculados
// da própria curva, então VPS, VDF, Vm e IP são coerentes entre si.
const ED = 0.45
function velocity(t: number) {
  if (t < 0.11) return ED + (1 - ED) * Math.sin((t / 0.11) * (Math.PI / 2))
  if (t < 0.3) return 1 - 0.4 * ((t - 0.11) / 0.19) ** 0.8
  if (t < 0.36) return 0.6 + 0.06 * Math.sin(((t - 0.3) / 0.06) * Math.PI)
  return 0.6 - (0.6 - ED) * ((t - 0.36) / 0.64) ** 0.9
}

const VPS = 96 // cm/s no pico sistólico
const SCALE_MAX = 120 // topo da escala, em cm/s
const W = 1000
const H = 100
const PEAK_T = 0.11

let sum = 0
for (let i = 0; i < 1000; i++) sum += velocity(i / 1000)
const vm = (sum / 1000) * VPS
const vdf = ED * VPS
const ip = (VPS - vdf) / vm
const fmt = (n: number, d = 0) => n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d })

const y = (v: number) => H - (v * VPS * H) / SCALE_MAX
const pctY = (v: number) => `${(y(v) / H) * 100}%`
const pct = (x: number) => `${(x / W) * 100}%`

// Monta a curva para um número de ciclos; o ciclo do meio recebe os calipers
function build(cycles: number) {
  const pts: string[] = []
  for (let i = 0; i <= 400; i++) {
    const x = (i / 400) * W
    pts.push(`${x.toFixed(1)},${y(velocity(((i / 400) * cycles) % 1)).toFixed(2)}`)
  }
  const cycleW = W / cycles
  const mid = Math.floor(cycles / 2)
  return {
    line: `M${pts.join(" L")}`,
    area: `M0,${H} L${pts.join(" L")} L${W},${H} Z`,
    peakX: (mid + PEAK_T) * cycleW,
    edX: (mid + 1) * cycleW - 2,
  }
}

export function DopplerSpectrum() {
  return (
    <figure className="relative pr-8">
      <div className="sm:hidden"><Trace cycles={3} /></div>
      <div className="hidden sm:block"><Trace cycles={5} /></div>
      <figcaption className="-mr-8 mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm text-white/55">
        <span>Doppler transcraniano, artéria cerebral média, janela temporal</span>
        <span className="tabular-nums text-white/80">
          Vm {fmt(vm)} cm/s, IP {fmt(ip, 2)}
        </span>
      </figcaption>
    </figure>
  )
}

function Trace({ cycles }: { cycles: number }) {
  const reduce = useReducedMotion()
  const { line, area, peakX, edX } = build(cycles)

  return (
      <div className="relative h-56 sm:h-72 lg:h-80">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id={`spec-${cycles}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#7fb2f0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1e5ebe" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          {[0, 40, 80, 120].map((v) => (
            <line key={v} x1="0" x2={W} y1={H - (v * H) / SCALE_MAX} y2={H - (v * H) / SCALE_MAX} stroke="#fff" strokeOpacity={v === 0 ? 0.4 : 0.08} vectorEffect="non-scaling-stroke" />
          ))}
          <motion.path d={area} fill={`url(#spec-${cycles})`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }} />
          <motion.path
            d={line}
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease: "easeInOut", delay: 0.3 }}
          />
          {/* linhas verticais dos calipers */}
          <line x1={peakX} x2={peakX} y1={y(1)} y2={H} stroke="#c8323c" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
          <line x1={edX} x2={edX} y1={y(ED)} y2={H} stroke="#5d9cf0" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* escala */}
        {[0, 40, 80, 120].map((v) => (
          <span key={v} className="absolute left-full ml-2 -translate-y-1/2 text-[11px] text-white/45 tabular-nums" style={{ top: `${100 - (v / SCALE_MAX) * 100}%` }} aria-hidden>
            {v}
          </span>
        ))}

        {/* calipers */}
        <motion.div
          className="absolute"
          style={{ left: pct(peakX), top: pctY(1) }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.4 }}
          aria-hidden
        >
          <span className="absolute -translate-x-1/2 -translate-y-1/2 text-lg leading-none font-bold text-arterial">+</span>
          <span className="absolute bottom-3 left-2 whitespace-nowrap rounded-sm bg-arterial px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums">
            VPS {fmt(VPS)} cm/s
          </span>
        </motion.div>
        <motion.div
          className="absolute"
          style={{ left: pct(edX), top: pctY(ED) }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.7, duration: 0.4 }}
          aria-hidden
        >
          <span className="absolute -translate-x-1/2 -translate-y-1/2 text-lg leading-none font-bold text-[#5d9cf0]">+</span>
          <span className="absolute bottom-3 right-2 whitespace-nowrap rounded-sm bg-venous px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums">
            VDF {fmt(vdf)} cm/s
          </span>
        </motion.div>
      </div>

  )
}
