import type { ReactNode } from "react"
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion"

import { C, Spectrum, body, display, useFont, useIn } from "./Video"

// Stories 1080x1920. Área segura do Instagram: o topo (~250px) e a base (~340px)
// ficam por baixo da barra de progresso, do nome e do campo de resposta.
export const STORY_FRAMES = 150 // 5 s; o último quadro é usado como imagem

function Story({ bg, children, light = false, brand = true }: { bg: string; children: ReactNode; light?: boolean; brand?: boolean }) {
  useFont()
  const frame = useCurrentFrame()
  return (
    <AbsoluteFill style={{ background: bg }}>
      <AbsoluteFill style={{ opacity: interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" }), padding: "250px 90px 340px", display: "flex", flexDirection: "column" }}>
        {brand && (
          <p style={{ ...body, fontWeight: 600, fontSize: 34, color: light ? "rgba(255,255,255,.6)" : C.muted, marginBottom: 48 }}>
            Doppler Neurovascular
          </p>
        )}
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  )
}

// 1. Enquete: deixe o meio livre para o adesivo de enquete
export function Quiz() {
  const frame = useCurrentFrame()
  return (
    <Story bg={C.console} light>
      <h1 style={{ ...display, color: "#fff", fontSize: 150, ...useIn(4) }}>Normal ou alterado?</h1>
      <p style={{ ...body, color: "rgba(255,255,255,.75)", fontSize: 46, lineHeight: 1.3, marginTop: 30, ...useIn(12) }}>
        Artéria cerebral média, adulto. Responda na enquete.
      </p>
      <div style={{ marginTop: "auto" }}>
        <Spectrum
          progress={interpolate(frame, [10, 90], [0, 1], { extrapolateRight: "clamp" })}
          calipers={interpolate(frame, [90, 105], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          height={480}
        />
      </div>
    </Story>
  )
}

// 2. Resposta
export function Answer() {
  const vals = [
    ["VPS", "96 cm/s"],
    ["VDF", "43 cm/s"],
    ["Vm", "58 cm/s"],
    ["IP", "0,91"],
  ]
  return (
    <Story bg={C.console} light>
      <p style={{ ...body, color: C.blueLight, fontWeight: 600, fontSize: 44, ...useIn(0) }}>Resposta</p>
      <h1 style={{ ...display, color: "#fff", fontSize: 230, marginTop: 10, ...useIn(6) }}>Normal.</h1>
      <p style={{ ...body, color: "rgba(255,255,255,.8)", fontSize: 48, lineHeight: 1.3, marginTop: 30, ...useIn(14) }}>
        Fluxo de baixa resistência, com diástole mantida, como se espera na artéria cerebral média.
      </p>
      <div style={{ marginTop: 60, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {vals.map(([k, v], i) => (
          <div key={k} style={{ border: "2px solid rgba(255,255,255,.16)", borderRadius: 12, padding: "26px 32px", ...useIn(22 + i * 5) }}>
            <p style={{ ...body, fontSize: 34, color: "rgba(255,255,255,.6)" }}>{k}</p>
            <p style={{ ...display, fontSize: 80, color: "#fff", marginTop: 6 }}>{v}</p>
          </div>
        ))}
      </div>
      <p style={{ ...body, color: "#fff", fontWeight: 600, fontSize: 46, lineHeight: 1.3, marginTop: "auto", ...useIn(48) }}>
        Quer interpretar com segurança? Veja o próximo story.
      </p>
    </Story>
  )
}

const apps = ["AVC e estenose", "Vasoespasmo pós-HSA", "Microembolia", "Teste de microbolhas", "Anemia falciforme", "Parada circulatória cerebral"]

// 3. Apresentação do curso
export function Course() {
  return (
    <Story bg={C.paper}>
      <h1 style={{ ...display, color: C.ink, fontSize: 118, ...useIn(4) }}>Curso de Doppler transcraniano, carótidas e vertebrais</h1>
      <p style={{ ...body, color: C.muted, fontSize: 44, lineHeight: 1.3, marginTop: 30, ...useIn(12) }}>
        Para médicos. Do ajuste do aparelho ao laudo.
      </p>
      <div style={{ marginTop: "auto" }}>
        {apps.map((a, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const s = useIn(20 + i * 6)
          return (
            <div key={a} style={{ borderTop: "2px solid rgba(15,33,48,.15)", padding: "18px 0", ...s }}>
              <p style={{ ...body, fontWeight: 600, fontSize: 42, color: C.ink }}>{a}</p>
            </div>
          )
        })}
      </div>
    </Story>
  )
}

// 4. Prática no hospital
export function Practice() {
  const frame = useCurrentFrame()
  const scale = interpolate(frame, [0, STORY_FRAMES], [1.08, 1])
  return (
    <AbsoluteFill style={{ background: C.console }}>
      <AbsoluteFill style={{ height: 1180, overflow: "hidden" }}>
        <Img src={staticFile("hospital.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 80%", transform: `scale(${scale})` }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,23,35,.55) 0%, rgba(10,23,35,0) 25%, rgba(10,23,35,0) 65%, #0a1723 100%)" }} />
      </AbsoluteFill>
      <Story bg="transparent" light brand={false}>
        <div style={{ marginTop: "auto" }}>
          <p style={{ ...display, color: "#fff", fontSize: 220, ...useIn(6) }}>10 exames</p>
          <p style={{ ...display, color: "#fff", fontSize: 84, marginTop: 10, ...useIn(14) }}>por aluno, em pacientes reais</p>
          <p style={{ ...body, color: "rgba(255,255,255,.8)", fontSize: 44, lineHeight: 1.3, marginTop: 36, ...useIn(24) }}>
            Doppler transcraniano, carótidas e vertebrais, com o professor ao seu lado. Hospital São Lucas, Campo Largo (PR).
          </p>
        </div>
      </Story>
    </AbsoluteFill>
  )
}

// 5. Professor
export function Teacher() {
  return (
    <Story bg="#ffffff">
      <Img src={staticFile("instrutor.jpg")} style={{ width: 900, height: 640, objectFit: "cover", objectPosition: "50% 20%", borderRadius: 16, ...useIn(4) }} />
      <div style={{ marginTop: "auto" }}>
        <p style={{ ...body, fontSize: 40, color: C.muted, ...useIn(10) }}>Quem ensina</p>
        <h1 style={{ ...display, color: C.ink, fontSize: 110, marginTop: 14, ...useIn(14) }}>Dr. Diego de Borba Damasio</h1>
        <p style={{ ...body, fontSize: 44, color: C.ink, lineHeight: 1.3, marginTop: 24, ...useIn(22) }}>
          Médico ultrassonografista desde 2006. Especialista em Ultrassonografia Geral e em Ginecologia e Obstetrícia.
        </p>
        <p style={{ ...body, fontSize: 34, color: C.muted, marginTop: 16, ...useIn(28) }}>CRM-PR 23.330, RQE 22.702, RQE 37.728</p>
      </div>
    </Story>
  )
}

const plans = [
  { n: "Online", d: "Aulas online e material didático", p: "R$ 1.000", dark: false },
  { n: "Teórico + Presencial", d: "Mais 1 dia de aula com o professor", p: "R$ 1.500", dark: false },
  { n: "Teórico + Presencial + Prático", d: "Mais 10 exames em pacientes reais", p: "R$ 3.000", dark: true },
]

// 6. Planos
export function Plans() {
  return (
    <Story bg={C.paper}>
      <h1 style={{ ...display, color: C.ink, fontSize: 140, ...useIn(4) }}>Escolha como quer aprender</h1>
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 22 }}>
        {plans.map((p, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const s = useIn(14 + i * 8)
          return (
            <div key={p.n} style={{ background: p.dark ? C.console : "#fff", color: p.dark ? "#fff" : C.ink, border: p.dark ? "none" : "2px solid rgba(15,33,48,.15)", borderRadius: 16, padding: "30px 40px", ...s }}>
              <p style={{ ...body, fontSize: 36, fontWeight: 600, color: p.dark ? C.blueLight : C.ink }}>{p.n}</p>
              <p style={{ ...body, fontSize: 32, color: p.dark ? "rgba(255,255,255,.7)" : C.muted, marginTop: 6 }}>{p.d}</p>
              <p style={{ ...display, fontSize: 104, marginTop: 12 }}>{p.p}</p>
            </div>
          )
        })}
        <p style={{ ...body, fontSize: 40, color: C.muted, marginTop: 14, ...useIn(44) }}>Em até 6x no cartão. Vagas presenciais limitadas.</p>
      </div>
    </Story>
  )
}

// 7. Grupo gratuito: deixe a base livre para o adesivo de link
export function Group() {
  const frame = useCurrentFrame()
  return (
    <Story bg={C.blue} light>
      <h1 style={{ ...display, color: "#fff", fontSize: 170, ...useIn(4) }}>Entre no grupo gratuito</h1>
      <p style={{ ...body, color: "rgba(255,255,255,.88)", fontSize: 50, lineHeight: 1.3, marginTop: 36, ...useIn(12) }}>
        Materiais, dicas do professor e aulas ao vivo gratuitas antes da abertura da turma.
      </p>
      <div style={{ marginTop: 60, opacity: 0.9 }}>
        <Spectrum progress={interpolate(frame, [0, 110], [0, 1], { extrapolateRight: "clamp" })} height={220} cycles={4} />
      </div>
      <p style={{ ...body, color: "#fff", fontWeight: 700, fontSize: 52, marginTop: 70, ...useIn(30) }}>Toque no link abaixo</p>
    </Story>
  )
}

export const STORIES = [
  ["Story1-Enquete", Quiz],
  ["Story2-Resposta", Answer],
  ["Story3-Curso", Course],
  ["Story4-Pratica", Practice],
  ["Story5-Professor", Teacher],
  ["Story6-Planos", Plans],
  ["Story7-Grupo", Group],
] as const
