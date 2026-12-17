import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import {
  AbsoluteFill,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"

// Mesma identidade do site
export const C = {
  paper: "#f2f5f7",
  ink: "#0f2130",
  muted: "#4c5d6b",
  console: "#0a1723",
  gel: "#dce6ec",
  red: "#c8323c",
  blue: "#1e5ebe",
  blueLight: "#7fb2f0",
}

export const display: CSSProperties = {
  fontFamily: "Archivo",
  fontStretch: "72%",
  fontWeight: 700,
  lineHeight: 0.98,
  letterSpacing: "-0.01em",
  margin: 0,
}
export const body: CSSProperties = { fontFamily: "Archivo", fontWeight: 400, margin: 0 }

export function useFont() {
  const [handle] = useState(() => delayRender("Carregando fonte"))
  useEffect(() => {
    const font = new FontFace("Archivo", `url(${staticFile("Archivo.ttf")})`, { stretch: "62% 125%", weight: "100 900" })
    font.load().then((f) => {
      document.fonts.add(f)
      continueRender(handle)
    })
  }, [handle])
}

// Entrada suave (sobe e aparece) a partir de um quadro
export function useIn(delay = 0) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } })
  return { opacity: s, transform: `translateY(${(1 - s) * 40}px)` }
}

// Cena com fade de entrada e saída
function Scene({ children, bg, duration }: { children: ReactNode; bg: string; duration: number }) {
  const frame = useCurrentFrame()
  const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], { extrapolateRight: "clamp" })
  return (
    <AbsoluteFill style={{ background: bg, opacity, padding: "180px 90px 220px", display: "flex", flexDirection: "column" }}>
      {children}
    </AbsoluteFill>
  )
}

// ── Espectro Doppler (mesma curva do site) ──────────────────
const ED = 0.45
function velocity(t: number) {
  if (t < 0.11) return ED + (1 - ED) * Math.sin((t / 0.11) * (Math.PI / 2))
  if (t < 0.3) return 1 - 0.4 * ((t - 0.11) / 0.19) ** 0.8
  if (t < 0.36) return 0.6 + 0.06 * Math.sin(((t - 0.3) / 0.06) * Math.PI)
  return 0.6 - (0.6 - ED) * ((t - 0.36) / 0.64) ** 0.9
}

export function Spectrum({ progress, height = 520, cycles = 3, calipers = 0 }: { progress: number; height?: number; cycles?: number; calipers?: number }) {
  const W = 900
  const H = height
  const y = (v: number) => H - v * 0.8 * H
  const n = Math.max(2, Math.round(400 * progress))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = (i / 400) * W
    pts.push(`${x.toFixed(1)},${y(velocity(((i / 400) * cycles) % 1)).toFixed(1)}`)
  }
  const lastX = (n / 400) * W
  const cw = W / cycles
  const mid = Math.floor(cycles / 2)
  const peakX = (mid + 0.11) * cw
  const edX = (mid + 1) * cw - 3
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="50%" stopColor={C.blueLight} stopOpacity="0.45" />
          <stop offset="100%" stopColor={C.blue} stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={0} x2={W} y1={H - (i * H) / 3.75} y2={H - (i * H) / 3.75} stroke="#fff" strokeOpacity={i === 0 ? 0.4 : 0.08} strokeWidth={2} />
      ))}
      <path d={`M0,${H} L${pts.join(" L")} L${lastX},${H} Z`} fill="url(#g)" />
      <path d={`M${pts.join(" L")}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      {calipers > 0 && (
        <g opacity={calipers}>
          <line x1={peakX} x2={peakX} y1={y(1)} y2={H} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
          <rect x={peakX + 14} y={y(1) - 78} width={250} height={56} rx={6} fill={C.red} />
          <text x={peakX + 30} y={y(1) - 38} fill="#fff" style={{ ...body, fontWeight: 600, fontSize: 32 }}>VPS 96 cm/s</text>
          <line x1={edX} x2={edX} y1={y(ED)} y2={H} stroke="#5d9cf0" strokeWidth={3} strokeDasharray="10 8" />
          <rect x={edX - 264} y={y(ED) - 78} width={250} height={56} rx={6} fill={C.blue} />
          <text x={edX - 248} y={y(ED) - 38} fill="#fff" style={{ ...body, fontWeight: 600, fontSize: 32 }}>VDF 43 cm/s</text>
        </g>
      )}
    </svg>
  )
}

// ── Cenas ───────────────────────────────────────────────────
function S1({ d }: { d: number }) {
  const frame = useCurrentFrame()
  const t = useIn(30)
  return (
    <Scene bg={C.console} duration={d}>
      <h1 style={{ ...display, color: "#fff", fontSize: 128, ...t }}>Você domina o Doppler neurovascular?</h1>
      <div style={{ marginTop: "auto" }}>
        <Spectrum progress={interpolate(frame, [5, 95], [0, 1], { extrapolateRight: "clamp" })} calipers={interpolate(frame, [95, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </div>
    </Scene>
  )
}

function S2({ d }: { d: number }) {
  return (
    <Scene bg={C.console} duration={d}>
      <p style={{ ...body, color: "rgba(255,255,255,.6)", fontSize: 40, ...useIn(0) }}>Curso para médicos</p>
      <h1 style={{ ...display, color: "#fff", fontSize: 170, marginTop: 30, ...useIn(6) }}>Doppler transcraniano, carótidas e vertebrais</h1>
      <p style={{ ...body, color: "rgba(255,255,255,.78)", fontSize: 50, lineHeight: 1.3, marginTop: "auto", ...useIn(22) }}>
        Do ajuste do aparelho ao laudo.
      </p>
    </Scene>
  )
}

const apps = ["AVC e estenose", "Vasoespasmo pós-HSA", "Microembolia", "Teste de microbolhas", "Anemia falciforme", "Parada circulatória cerebral"]
function S3({ d }: { d: number }) {
  return (
    <Scene bg={C.paper} duration={d}>
      <h2 style={{ ...display, color: C.ink, fontSize: 112, ...useIn(0) }}>Um exame à beira do leito que responde perguntas urgentes</h2>
      <div style={{ marginTop: "auto" }}>
        {apps.map((a, i) => (
          <AppRow key={a} label={a} delay={14 + i * 9} />
        ))}
      </div>
    </Scene>
  )
}
function AppRow({ label, delay }: { label: string; delay: number }) {
  const s = useIn(delay)
  return (
    <div style={{ borderTop: `2px solid rgba(15,33,48,.15)`, padding: "26px 0", ...s }}>
      <p style={{ ...body, fontWeight: 600, fontSize: 52, color: C.ink }}>{label}</p>
    </div>
  )
}

const crit = [
  { v: "≥ 230", u: "cm/s", l: "VPS na carótida interna", m: "estenose ≥ 70% (SRU)" },
  { v: "> 3", u: "", l: "Índice de Lindegaard", m: "favorece vasoespasmo após HSA" },
  { v: "≥ 200", u: "cm/s", l: "TAMMV na anemia falciforme", m: "exame anormal" },
]
function S4({ d }: { d: number }) {
  return (
    <Scene bg={C.paper} duration={d}>
      <h2 style={{ ...display, color: C.ink, fontSize: 112, ...useIn(0) }}>Números que precisam estar na ponta da língua</h2>
      <div style={{ marginTop: "auto" }}>
        {crit.map((c, i) => (
          <CritRow key={c.l} {...c} delay={12 + i * 14} />
        ))}
      </div>
    </Scene>
  )
}
function CritRow({ v, u, l, m, delay }: { v: string; u: string; l: string; m: string; delay: number }) {
  return (
    <div style={{ borderTop: `2px solid rgba(15,33,48,.15)`, padding: "30px 0", ...useIn(delay) }}>
      <p style={{ ...display, color: C.red, fontSize: 150 }}>
        {v}
        {u && <span style={{ ...body, fontWeight: 600, fontSize: 48, color: C.muted, marginLeft: 16 }}>{u}</span>}
      </p>
      <p style={{ ...body, fontWeight: 600, fontSize: 44, color: C.ink, marginTop: 10 }}>{l}</p>
      <p style={{ ...body, fontSize: 38, color: C.muted, marginTop: 4 }}>{m}</p>
    </div>
  )
}

function S5({ d }: { d: number }) {
  const frame = useCurrentFrame()
  const scale = interpolate(frame, [0, d], [1.08, 1.0])
  return (
    <AbsoluteFill style={{ background: C.console, opacity: interpolate(frame, [0, 10, d - 10, d], [0, 1, 1, 0]) }}>
      <AbsoluteFill style={{ overflow: "hidden", height: 1120 }}>
        <Img src={staticFile("hospital.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 80%", transform: `scale(${scale})` }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,23,35,0) 70%, #0a1723 100%)" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ padding: "0 90px 200px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <p style={{ ...display, color: "#fff", fontSize: 200, ...useIn(8) }}>10 exames</p>
        <p style={{ ...display, color: "#fff", fontSize: 96, marginTop: 10, ...useIn(16) }}>por aluno, em pacientes reais</p>
        <p style={{ ...body, color: "rgba(255,255,255,.8)", fontSize: 46, lineHeight: 1.3, marginTop: 40, ...useIn(28) }}>
          Com o professor ao seu lado, no Hospital São Lucas, em Campo Largo (PR).
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

function S6({ d }: { d: number }) {
  return (
    <Scene bg="#ffffff" duration={d}>
      <p style={{ ...body, fontSize: 40, color: C.muted, ...useIn(0) }}>Quem ensina</p>
      <Img
        src={staticFile("instrutor.jpg")}
        style={{ width: 620, height: 775, objectFit: "cover", borderRadius: 16, marginTop: 40, ...useIn(6) }}
      />
      <div style={{ marginTop: "auto" }}>
        <h2 style={{ ...display, color: C.ink, fontSize: 116, ...useIn(16) }}>Dr. Diego de Borba Damasio</h2>
        <p style={{ ...body, fontSize: 46, color: C.ink, marginTop: 24, ...useIn(24) }}>Médico ultrassonografista desde 2006</p>
        <p style={{ ...body, fontSize: 36, color: C.muted, marginTop: 14, ...useIn(30) }}>CRM-PR 23.330, RQE 22.702, RQE 37.728</p>
      </div>
    </Scene>
  )
}

const plans = [
  { n: "Online", p: "R$ 1.000", dark: false },
  { n: "Teórico + Presencial", p: "R$ 1.500", dark: false },
  { n: "Teórico + Presencial + Prático", p: "R$ 3.000", dark: true },
]
function S7({ d }: { d: number }) {
  return (
    <Scene bg={C.paper} duration={d}>
      <h2 style={{ ...display, color: C.ink, fontSize: 128, ...useIn(0) }}>Escolha como quer aprender</h2>
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 24 }}>
        {plans.map((p, i) => (
          <PlanCard key={p.n} {...p} delay={12 + i * 10} />
        ))}
        <p style={{ ...body, fontSize: 42, color: C.muted, marginTop: 16, ...useIn(48) }}>Em até 6x no cartão. Vagas presenciais limitadas.</p>
      </div>
    </Scene>
  )
}
function PlanCard({ n, p, dark, delay }: { n: string; p: string; dark: boolean; delay: number }) {
  return (
    <div
      style={{
        background: dark ? C.console : "#fff",
        color: dark ? "#fff" : C.ink,
        border: dark ? "none" : "2px solid rgba(15,33,48,.15)",
        borderRadius: 16,
        padding: "34px 40px",
        ...useIn(delay),
      }}
    >
      <p style={{ ...body, fontSize: 38, fontWeight: 600, color: dark ? C.blueLight : C.muted }}>{n}</p>
      <p style={{ ...display, fontSize: 120, marginTop: 8 }}>{p}</p>
    </div>
  )
}

function S8({ d }: { d: number }) {
  const frame = useCurrentFrame()
  return (
    <Scene bg={C.blue} duration={d}>
      <h2 style={{ ...display, color: "#fff", fontSize: 150, ...useIn(0) }}>Entre no grupo gratuito</h2>
      <p style={{ ...body, color: "rgba(255,255,255,.85)", fontSize: 50, lineHeight: 1.3, marginTop: 40, ...useIn(10) }}>
        Materiais, dicas do professor e aulas ao vivo gratuitas antes da abertura da turma.
      </p>
      <div style={{ marginTop: "auto", ...useIn(22) }}>
        <div style={{ display: "inline-block", background: "#fff", color: C.ink, borderRadius: 12, padding: "34px 50px" }}>
          <p style={{ ...body, fontWeight: 700, fontSize: 56 }}>Link na bio</p>
        </div>
        <div style={{ marginTop: 70, opacity: 0.9 }}>
          <Spectrum progress={interpolate(frame, [0, d - 15], [0, 1], { extrapolateRight: "clamp" })} height={240} cycles={4} />
        </div>
      </div>
    </Scene>
  )
}

// ── Montagem ────────────────────────────────────────────────
export const SCENES: [(p: { d: number }) => ReactNode, number][] = [
  [S1, 120],
  [S2, 150],
  [S3, 180],
  [S4, 165],
  [S5, 180],
  [S6, 165],
  [S7, 180],
  [S8, 150],
]
export const TOTAL = SCENES.reduce((a, [, d]) => a + d, 0)

export function CursoDoppler() {
  useFont()
  let from = 0
  return (
    <AbsoluteFill style={{ background: C.console }}>
      {SCENES.map(([Comp, d], i) => {
        const start = from
        from += d
        return (
          <Sequence key={i} from={start} durationInFrames={d}>
            <Comp d={d} />
          </Sequence>
        )
      })}
    </AbsoluteFill>
  )
}
