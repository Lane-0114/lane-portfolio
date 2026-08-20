import { useEffect, useState } from 'react'
import XiaoheiCat from '@/components/XiaoheiCat'
import CosmicCanvas from '@/components/CosmicCanvas'
import AemeathFloaters from '@/components/AemeathFloaters'
import { Reveal, Typewriter, TiltCard, ScrollProgress, CursorGlow, CountUp } from '@/components/motion'
import { Badge } from '@/components/ui/badge'
import photo from '@/assets/photo.jpg'

const GOLD = '#e0b873'
const PINK = '#f9a8d4'

const NAV = [
  ['Focus', 'direction'], ['Works', 'work'], ['Journey', 'journey'], ['Honors', 'honors'], ['Life', 'life'],
] as const

const timeline = [
  { year: '2018 — 2022', title: 'Xiamen University · BA English Language & Literature', desc: 'Three-time Academic Excellence Scholarship winner and "Merit Student" — where the language and writing foundation was laid.', tag: 'Study' },
  { year: '2020', title: 'CIFIT · Escort Interpreter', desc: 'Hosted the Consul General of Ghana in Guangzhou: itinerary planning, on-site interpreting and guest reception, praised by the organizing committee.', tag: 'Practice' },
  { year: '2021 — 2022', title: 'Jingyida Translation · Translation Intern', desc: 'Proofread 100K+ words and translated 150K+ words of game text across medical, legal, news and gaming domains.', tag: 'Practice' },
  { year: '2022 — 2024', title: 'UIBE · MA Conference Interpreting', desc: 'From "translating language" to "translating ideas" at one of China\'s top interpreting programs.', tag: 'Study' },
  { year: '2023', title: 'Taiyuan Energy Low-Carbon Forum · Conference Interpreter', desc: 'Escort interpreting for the US Commercial Service counsellor delegation and a high-level symposium on China–US energy cooperation.', tag: 'Practice' },
  { year: '2024 — Present', title: 'Zijin Mining · International Division, General Office', desc: 'Secretary & Translator. Also building Skills and AI agents for the department — turning AI into everyday productivity.', tag: 'Career', highlight: true },
]

const agents = [
  {
    icon: '📝', name: 'Official Document Writing Skill', status: 'Live',
    desc: 'A writing-assistant Skill for daily administrative work: notices, minutes and letters drafted in one click, auto-aligned with corporate formatting and tone conventions.',
    tags: ['Skill', 'Admin', 'Formatting'],
  },
  {
    icon: '🌐', name: 'Interpreting Prep Agent', status: 'Live',
    desc: 'A warm-up partner for conference interpreting: feed it the topic and background materials, get bilingual glossaries, briefing notes and Q&A prep sheets.',
    tags: ['Agent', 'Interpreting', 'Glossary'],
  },
  {
    icon: '🔍', name: 'Translation QA Skill', status: 'Iterating',
    desc: 'A quality-check pipeline for translations covering consistency, omissions and terminology — distilling 100K words of proofreading experience into a reusable AI workflow.',
    tags: ['Skill', 'QA', 'Terminology'],
  },
  {
    icon: '📚', name: 'International Business Knowledge Agent', status: 'Planned',
    desc: 'A Q&A knowledge base capturing country policies, mining terminology and partner profiles — so newcomers can find "what the veterans know" in three minutes.',
    tags: ['Agent', 'RAG', 'Knowledge'],
  },
]

const stats = [
  { to: 150, suffix: 'K+', label: 'Words of game text translated' },
  { to: 100, suffix: 'K+', label: 'Words proofread' },
  { to: 8, suffix: '.0', label: 'IELTS score' },
  { to: 2, suffix: '', label: 'CATTI Level-2 certificates' },
]

const honors = [
  'CATTI Level 2 Interpreting & Translation', 'IELTS 8.0', 'TEM-4 (Excellent)',
  '"21st Century Cup" National English Speech Contest — National 2nd Prize',
  'National English Translation Contest — National 3rd Prize',
  'Cross-Strait Vocational Skills Competition (English Speaking) — Provincial 2nd Prize',
  '"FLTRP · ETIC Cup" Reading Contest — XMU 1st Prize',
  'International Organization Innovation Competition — XMU 1st Prize (Team Lead)',
]

const directions = [
  { icon: '🤖', title: 'AI × Language', desc: 'Building Skills and agents for my department, so that translation, administrative writing and cross-cultural communication are genuinely augmented by AI.' },
  { icon: '🔬', title: 'Research Exploration', desc: 'Following LLMs, interpreting cognition and human–AI collaboration — turning problems from practice into questions worth studying.' },
  { icon: '🌱', title: 'Personal Growth', desc: 'Like archery — aim, breathe, release. Sharpening myself patiently, for the long run.' },
]

function SectionTitle({ no, kicker, title }: { no: string; kicker: string; title: string }) {
  return (
    <Reveal>
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-sm" style={{ color: PINK }}>{no}</span>
          <span className="text-xs tracking-[0.3em]" style={{ color: GOLD }}>{kicker}</span>
          <span className="h-px flex-1 max-w-24 bg-white/15" />
        </div>
        <h2 className="font-serif-sc text-3xl md:text-5xl font-bold text-white tracking-tight">{title}</h2>
      </div>
    </Reveal>
  )
}

export default function Home() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    NAV.forEach(([, id]) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <div className="grain min-h-screen text-slate-200 relative" style={{ background: '#07070f' }}>

      {/* Global cosmic background */}
      <CosmicCanvas className="fixed inset-0 w-full h-full z-0" />
      <AemeathFloaters count={5} />
      <CursorGlow />
      <ScrollProgress />
      {/* Nebula glows */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div className="absolute -top-40 right-[-10%] w-[42rem] h-[42rem] rounded-full opacity-25 blur-3xl" style={{ background: 'radial-gradient(circle, #7c3aed55, transparent 65%)', animation: 'nebula 14s ease-in-out infinite alternate' }} />
        <div className="absolute bottom-[-20%] left-[-8%] w-[38rem] h-[38rem] rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #f9a8d455, transparent 65%)', animation: 'nebula 18s ease-in-out infinite alternate-reverse' }} />
        <style>{`@keyframes nebula { from { transform: translate(0,0) scale(1) } to { transform: translate(-40px,30px) scale(1.12) } }`}</style>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-20 backdrop-blur-md bg-black/30 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#" className="font-mono text-sm text-white hover:opacity-80 transition-opacity">lane<span style={{ color: PINK }}>@</span>zijin</a>
          <div className="hidden md:flex gap-7 text-sm">
            {NAV.map(([t, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="transition-colors"
                style={{ color: active === id ? PINK : '#94a3b8', textShadow: active === id ? `0 0 12px ${PINK}88` : undefined }}
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10">

        {/* ===== Hero ===== */}
        <header className="relative min-h-screen flex items-center">
          <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-[1.25fr_1fr] gap-14 items-center w-full">
            <div>
              <Reveal>
                <p className="font-mono text-sm mb-5" style={{ color: GOLD }}>Hello, universe. I'm</p>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="font-serif-sc text-6xl md:text-8xl font-black text-white leading-none tracking-tight">
                  Lane Li
                  <span
                    className="block mt-4 text-3xl md:text-4xl font-semibold bg-clip-text text-transparent"
                    style={{ backgroundImage: `linear-gradient(100deg, ${GOLD}, ${PINK}, #a78bfa, ${GOLD})`, backgroundSize: '300% 100%', animation: 'grad-flow 8s ease-in-out infinite' }}
                  >
                    李佳浩
                    <style>{`@keyframes grad-flow { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }`}</style>
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-6 text-xl md:text-2xl text-slate-300 h-8 font-serif-sc">
                  <Typewriter phrases={['Translator / AI Builder', 'MA in Conference Interpreting', 'Skill & Agent Developer', 'Lifelong Growth Practitioner']} />
                </div>
              </Reveal>
              <Reveal delay={360}>
                <p className="mt-6 text-slate-400 leading-loose max-w-lg">
                  Secretary &amp; Translator at the <span className="text-slate-100">International Division of Zijin Mining</span>.
                  I build bridges between language and machines — developing Skills and AI agents
                  for my department, because technology lets human expression travel further.
                </p>
              </Reveal>
              <Reveal delay={480}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['CATTI Level 2', 'IELTS 8.0', 'AI Agent Dev'].map((t) => (
                    <Badge key={t} variant="outline" className="border-slate-700 text-slate-300 bg-white/5 px-3 py-1.5 hover:border-pink-300/50 hover:text-white transition-colors">{t}</Badge>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={600}>
                <div className="mt-12 flex items-end gap-6">
                  <XiaoheiCat size={110} className="drop-shadow-[0_0_18px_rgba(249,168,212,0.15)]" />
                  <p className="text-xs text-slate-500 pb-2">My buddy Xiaohei —<br />his pupils follow your cursor; click him for a meow 👀</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={300}>
              <TiltCard className="relative">
                <div className="absolute -inset-1.5 rounded-3xl opacity-70 blur-xl" style={{ background: `linear-gradient(135deg, ${GOLD}88, ${PINK}88)` }} />
                <div className="relative rounded-3xl overflow-hidden border border-white/15">
                  <img src={photo} alt="Lane at the archery range" className="w-full object-cover aspect-[4/3]" />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 to-transparent p-5">
                    <p className="text-sm text-white font-medium">Aim. Breathe. Release. 🏹</p>
                    <p className="text-xs text-slate-400 mt-0.5">Focus is a trainable skill</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 text-xs tracking-widest hidden md:flex flex-col items-center gap-2">
            <span>SCROLL</span>
            <span className="block w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" style={{ animation: 'drop 1.6s ease-in-out infinite' }} />
            <style>{`@keyframes drop { 0%{transform:scaleY(0);transform-origin:top} 50%{transform:scaleY(1);transform-origin:top} 51%{transform-origin:bottom} 100%{transform:scaleY(0);transform-origin:bottom} }`}</style>
          </div>
        </header>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-3 select-none">
          <div className="whitespace-nowrap font-mono text-sm text-slate-500" style={{ animation: 'marquee 26s linear infinite', display: 'inline-block' }}>
            {Array(3).fill('TRANSLATION ✦ INTERPRETING ✦ AI AGENTS ✦ SKILLS ✦ RESEARCH ✦ GROWTH ✦ LUO XIAOHEI ✦ AEMEATH ✦ ARCHERY ✦ ').map((s, i) => <span key={i}>{s}</span>)}
          </div>
          <style>{`@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-33.333%)} }`}</style>
        </div>

        {/* ===== Stats ===== */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <div className="text-center md:text-left">
                  <div className="font-serif-sc text-4xl md:text-5xl font-black" style={{ color: i % 2 ? PINK : GOLD }}>
                    <CountUp to={s.to} suffix={s.suffix} />
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-slate-500 tracking-wide">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Focus ===== */}
        <section id="direction" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="01" kicker="DIRECTION" title="Where I'm Headed" />
          <div className="grid md:grid-cols-3 gap-6">
            {directions.map((d, i) => (
              <Reveal key={d.title} delay={i * 120}>
                <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full hover:bg-white/[0.06] hover:-translate-y-1.5 hover:border-white/20 transition-all duration-300">
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{d.icon}</div>
                  <h3 className="font-serif-sc text-lg font-semibold text-white mb-2">{d.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Works ===== */}
        <section id="work" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="02" kicker="AI WORKS" title="Skills & Agents Portfolio" />
          <div className="grid md:grid-cols-2 gap-6">
            {agents.map((a, i) => (
              <Reveal key={a.name} delay={i * 100}>
                <div className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full overflow-hidden hover:border-white/25 hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" style={{ background: i % 2 ? `${PINK}33` : `${GOLD}33` }} />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-3xl group-hover:scale-110 transition-transform">{a.icon}</span>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border" style={{ borderColor: a.status === 'Live' ? '#4ade8066' : a.status === 'Iterating' ? `${GOLD}66` : `${PINK}66`, color: a.status === 'Live' ? '#4ade80' : a.status === 'Iterating' ? GOLD : PINK }}>{a.status}</span>
                    </div>
                    <h3 className="font-serif-sc text-lg font-semibold text-white mb-2 group-hover:text-amber-100 transition-colors">{a.name}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-5">{a.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {a.tags.map((t) => <span key={t} className="text-[11px] font-mono text-slate-500 bg-white/5 rounded px-2 py-1">{t}</span>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Journey ===== */}
        <section id="journey" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="03" kicker="JOURNEY" title="The Journey So Far" />
          <div className="relative border-l border-white/10 ml-2 space-y-12">
            {timeline.map((t, i) => (
              <Reveal key={t.title} delay={i * 60}>
                <div className="relative pl-9 group">
                  <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-transform group-hover:scale-125" style={{ borderColor: t.highlight ? PINK : GOLD, background: '#07070f', boxShadow: t.highlight ? `0 0 12px ${PINK}` : `0 0 8px ${GOLD}55` }} />
                  <div className="text-xs tracking-widest mb-1 font-mono" style={{ color: t.highlight ? PINK : GOLD }}>{t.year} · {t.tag}</div>
                  <h3 className="font-serif-sc text-lg font-semibold text-white">{t.title}</h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed max-w-2xl">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Honors ===== */}
        <section id="honors" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="04" kicker="CREDENTIALS" title="Credentials & Honors" />
          <Reveal>
            <div className="flex flex-wrap gap-3">
              {honors.map((h) => (
                <span key={h} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 hover:border-amber-200/50 hover:text-white hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all cursor-default">{h}</span>
              ))}
            </div>
            <p className="mt-7 text-sm text-slate-500 font-mono">toolbox: Trados · Office · AI translation & agent platforms</p>
          </Reveal>
        </section>

        {/* ===== Off duty ===== */}
        <section id="life" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="05" kicker="OFF DUTY" title="Beyond Work" />
          <div className="grid md:grid-cols-3 gap-6">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full hover:bg-white/[0.06] transition-colors">
                <div className="text-3xl mb-4">🏹</div>
                <h3 className="font-serif-sc font-semibold text-white mb-2">Archery</h3>
                <p className="text-sm text-slate-400 leading-relaxed">What archery taught me: the result isn't decided after the arrow leaves the string — it's decided in every breath before the draw.</p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full hover:bg-white/[0.06] transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif-sc font-semibold text-white mb-2">The Legend of Luo Xiaohei</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">"I just want to stay with you." A gentle yet steadfast story — my recharging station. The cat on this page is my tribute to Xiaohei. Try clicking him.</p>
                  </div>
                  <XiaoheiCat size={70} className="shrink-0 -mr-1 -mt-1" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="rounded-2xl border bg-white/[0.03] p-7 h-full relative overflow-hidden hover:bg-white/[0.06] transition-colors" style={{ borderColor: `${PINK}44` }}>
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-30" style={{ background: PINK }} />
                <div className="relative">
                  <div className="text-3xl mb-4">🌸</div>
                  <h3 className="font-serif-sc font-semibold mb-2" style={{ color: PINK }}>Wuthering Waves · Aimisi (爱弥斯)</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">"I hope I made you proud. I hope I didn't let you down." The pink-haired girl's starlight and warmth — the pink stars on this site, and the chibis drifting in the background, are from her.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== Credo ===== */}
        <section className="max-w-4xl mx-auto px-6 py-28 text-center">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.3em] mb-8" style={{ color: GOLD }}>CREDO</p>
            <blockquote className="font-serif-sc text-2xl md:text-4xl font-bold text-white leading-relaxed">
              "Language is the boundary —<br />and I want to be the one <span style={{ color: PINK }}>who builds the bridge</span>."
            </blockquote>
            <p className="mt-8 text-sm text-slate-500">— written before every translation and every line of code</p>
          </Reveal>
        </section>

        {/* ===== Footer ===== */}
        <footer className="relative border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="font-serif-sc text-white font-semibold text-xl">Let's talk</p>
              <p className="text-sm text-slate-400 mt-2">Translation · agents · research collaborations — or Luo Xiaohei and Wuthering Waves.</p>
            </div>
            <div className="text-sm text-slate-400 space-y-1.5 font-mono">
              <p>✉ <a className="hover:text-white transition-colors" href="mailto:laneinterpreting@163.com">laneinterpreting@163.com</a></p>
              <p>◈ Zijin Mining · International Division, General Office</p>
            </div>
          </div>
          <p className="text-center text-xs text-slate-600 pb-8">© 2026 Lane Li · Built with ❤ and stardust</p>
        </footer>
      </div>
    </div>
  )
}
