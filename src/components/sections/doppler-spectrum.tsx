import { motion, useReducedMotion } from "framer-motion"

// Gera uma onda espectral arterial de baixa resistência (padrão ACM / ACI):
// subida sistólica rápida, incisura dicrótica e queda diastólica gradual.
function velocity(t: number) {
  if (t < 0.11) return 0.32 + 0.68 * Math.sin((t / 0.11) * (Math.PI / 2))
  if (t < 0.3) return 1 - 0.45 * ((t - 0.11) / 0.19) ** 0.8
  if (t < 0.36) return 0.55 + 0.07 * Math.sin(((t - 0.3) / 0.06) * Math.PI)
  return 0.55 - 0.23 * ((t - 0.36) / 0.64) ** 0.9
}

const W = 560
const H = 260
const BASE = 210
const AMP = 165
const CYCLES = 4

function buildPath() {
  const pts: string[] = []
  const steps = 240
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * W
    const t = ((i / steps) * CYCLES) % 1
    pts.push(`${x.toFixed(1)},${(BASE - velocity(t) * AMP).toFixed(1)}`)
  }
  return pts
}

const pts = buildPath()
const line = `M${pts.join(" L")}`
const area = `M0,${BASE} L${pts.join(" L")} L${W},${BASE} Z`

export function DopplerSpectrum() {
  const reduce = useReducedMotion()

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#030b13] shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-white/55">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-signal" aria-hidden />
          DTC · ACM esquerda<span className="hidden sm:inline"> · janela temporal</span>
        </span>
        <span className="whitespace-nowrap">2 MHz · 54 mm</span>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Ilustração de espectro Doppler de artéria cerebral média">
          <defs>
            <linearGradient id="spec" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#9fd8ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#2f7bd8" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1="0" x2={W} y1={BASE - i * 41.25} y2={BASE - i * 41.25} stroke="#ffffff" strokeOpacity={i === 0 ? 0.35 : 0.07} />
          ))}
          {[0, 40, 80, 120].map((v, i) => (
            <text key={v} x={W - 6} y={BASE - i * 55 - 4} textAnchor="end" className="fill-white/40 font-mono" fontSize="10">
              {v}
            </text>
          ))}
          <text x={W - 6} y={22} textAnchor="end" className="fill-white/40 font-mono" fontSize="10">cm/s</text>

          <motion.path
            d={area}
            fill="url(#spec)"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          />
          <motion.path
            d={line}
            fill="none"
            stroke="#5fe0c8"
            strokeWidth="1.6"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
        </svg>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full" aria-hidden>
          <div className="animate-sweep h-full w-1/4 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>
      </div>

      <dl className="grid grid-cols-3 border-t border-white/10 font-mono text-white">
        {[
          ["VPS", "98 cm/s"],
          ["Vm", "62 cm/s"],
          ["IP", "0,92"],
        ].map(([k, v]) => (
          <div key={k} className="border-r border-white/10 px-4 py-3 last:border-r-0">
            <dt className="text-[10px] uppercase tracking-wider text-white/45">{k}</dt>
            <dd className="mt-0.5 text-sm tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
