import { useEffect, useState } from 'react'
import XiaoheiCat from '@/components/XiaoheiCat'
import CosmicCanvas from '@/components/CosmicCanvas'
import { Reveal, Typewriter, TiltCard, ScrollProgress, CursorGlow, CountUp } from '@/components/motion'
import { Badge } from '@/components/ui/badge'
import photo from '@/assets/photo.jpg'

const GOLD = '#e0b873'
const PINK = '#f9a8d4'

const NAV = [
  ['方向', 'direction'], ['作品', 'work'], ['轨迹', 'journey'], ['荣誉', 'honors'], ['生活', 'life'],
] as const

const timeline = [
  { year: '2018 — 2022', title: '厦门大学 · 外文学院', desc: '英语语言文学本科。三次学业优秀奖学金、"三好学生"，打下了语言与文字的基本功。', tag: '求学' },
  { year: '2020', title: '厦门投洽会 · 陪同翻译', desc: '接待加纳驻广州总领事一行，负责行程安排与现场翻译，获组委会一致认可。', tag: '实践' },
  { year: '2021 — 2022', title: '精艺达翻译 · 实习翻译', desc: '校对超 10 万字、游戏文本翻译超 15 万字，横跨医学、法律、新闻与游戏领域。', tag: '实践' },
  { year: '2022 — 2024', title: '对外经济贸易大学', desc: '英语口译（国际会议口译）硕士。从"译出语言"走向"译出思想"。', tag: '求学' },
  { year: '2023', title: '太原能源低碳发展论坛 · 会议口译', desc: '为美国商务处参赞一行及高级别座谈会提供口译，助力中外能源合作沟通。', tag: '实践' },
  { year: '2024 — 至今', title: '紫金矿业 · 国际事业部综合处', desc: '文秘与翻译。同时在部门内开发 Skill 与智能体，把 AI 变成日常工作的生产力。', tag: '职业', highlight: true },
]

const agents = [
  {
    icon: '📝', name: '公文写作 Skill', status: '在用',
    desc: '面向综合处日常文秘场景的写作助手 Skill：通知、纪要、函件一键起稿，自动对齐单位公文格式与用语规范。',
    tags: ['Skill', '文秘', '格式规范'],
  },
  {
    icon: '🌐', name: '译前准备智能体', status: '在用',
    desc: '会议口译的"赛前热身"搭子：输入会议主题与背景材料，自动生成双语术语表、背景简报与问答预案。',
    tags: ['智能体', '口译', '术语库'],
  },
  {
    icon: '🔍', name: '翻译质检 Skill', status: '迭代中',
    desc: '对译稿做一致性、漏译与术语核查的质检流程，把"校对 10 万字"的经验固化成可复用的 AI 工序。',
    tags: ['Skill', 'QA', '术语一致'],
  },
  {
    icon: '📚', name: '国际业务知识库智能体', status: '规划中',
    desc: '沉淀部门国别政策、矿业术语与合作方信息的问答型知识库，让新员工也能三分钟查到"老师傅脑子里的东西"。',
    tags: ['智能体', 'RAG', '知识管理'],
  },
]

const stats = [
  { to: 15, suffix: '万+', label: '游戏文本翻译（字）' },
  { to: 10, suffix: '万+', label: '译稿校对（字）' },
  { to: 8, suffix: '.0', label: '雅思成绩' },
  { to: 2, suffix: ' 项', label: 'CATTI 二级证书' },
]

const honors = [
  'CATTI 二级口译 · 二级笔译', '雅思 8.0', '英语专业四级（优秀）',
  '"21世纪杯"全国英语演讲比赛 国家级二等奖', '全国大学生英语翻译大赛 国家级三等奖',
  '海峡两岸职业技能大赛英语口语 省级二等奖', '"外研社·国才杯"阅读大赛 校一等奖',
  '国际组织大学生创新大赛 校一等奖（队长）',
]

const directions = [
  { icon: '🤖', title: 'AI × 语言', desc: '为部门开发 Skill 与智能体，让翻译、文秘与跨文化沟通被 AI 真正增强。' },
  { icon: '🔬', title: '科研探索', desc: '关注大模型、口译认知与人机协同，把实践中的问题变成值得研究的课题。' },
  { icon: '🌱', title: '个人成长', desc: '像射箭一样——瞄准、呼吸、放箭。在长期主义里持续打磨自己。' },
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

  // 导航当前区块高亮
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

      {/* 全局宇宙背景 */}
      <CosmicCanvas className="fixed inset-0 w-full h-full z-0" />
      <CursorGlow />
      <ScrollProgress />
      {/* 星云光斑 */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <div className="absolute -top-40 right-[-10%] w-[42rem] h-[42rem] rounded-full opacity-25 blur-3xl" style={{ background: 'radial-gradient(circle, #7c3aed55, transparent 65%)', animation: 'nebula 14s ease-in-out infinite alternate' }} />
        <div className="absolute bottom-[-20%] left-[-8%] w-[38rem] h-[38rem] rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #f9a8d455, transparent 65%)', animation: 'nebula 18s ease-in-out infinite alternate-reverse' }} />
        <style>{`@keyframes nebula { from { transform: translate(0,0) scale(1) } to { transform: translate(-40px,30px) scale(1.12) } }`}</style>
      </div>

      {/* 顶部导航 */}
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
                <p className="font-mono text-sm mb-5" style={{ color: GOLD }}>你好， universe. 我是</p>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="font-serif-sc text-6xl md:text-8xl font-black text-white leading-none tracking-tight">
                  李佳浩
                  <span
                    className="block mt-4 text-3xl md:text-4xl font-semibold bg-clip-text text-transparent"
                    style={{ backgroundImage: `linear-gradient(100deg, ${GOLD}, ${PINK}, #a78bfa, ${GOLD})`, backgroundSize: '300% 100%', animation: 'grad-flow 8s ease-in-out infinite' }}
                  >
                    Lane Li
                    <style>{`@keyframes grad-flow { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }`}</style>
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-6 text-xl md:text-2xl text-slate-300 h-8 font-serif-sc">
                  <Typewriter phrases={['译者 / AI Builder', '国际会议口译硕士', 'Skill 与智能体开发者', '终身成长练习生']} />
                </div>
              </Reveal>
              <Reveal delay={360}>
                <p className="mt-6 text-slate-400 leading-loose max-w-lg">
                  现就职于<span className="text-slate-100">紫金矿业国际事业部综合处</span>，担任文秘与翻译。
                  我在语言与机器之间搭路——为部门开发 Skill 和智能体，
                  相信技术能让人的表达走得更远。
                </p>
              </Reveal>
              <Reveal delay={480}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['CATTI 二级口笔译', 'IELTS 8.0', 'AI Agent 开发'].map((t) => (
                    <Badge key={t} variant="outline" className="border-slate-700 text-slate-300 bg-white/5 px-3 py-1.5 hover:border-pink-300/50 hover:text-white transition-colors">{t}</Badge>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={600}>
                <div className="mt-12 flex items-end gap-6">
                  <XiaoheiCat size={110} className="drop-shadow-[0_0_18px_rgba(249,168,212,0.15)]" />
                  <p className="text-xs text-slate-500 pb-2">我的小伙伴小黑<br />瞳孔会跟着你的鼠标走，点它会喵 👀</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={300}>
              <TiltCard className="relative">
                <div className="absolute -inset-1.5 rounded-3xl opacity-70 blur-xl" style={{ background: `linear-gradient(135deg, ${GOLD}88, ${PINK}88)` }} />
                <div className="relative rounded-3xl overflow-hidden border border-white/15">
                  <img src={photo} alt="李佳浩在射箭馆" className="w-full object-cover aspect-[4/3]" />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 to-transparent p-5">
                    <p className="text-sm text-white font-medium">瞄准，然后放箭 🏹</p>
                    <p className="text-xs text-slate-400 mt-0.5">专注是一种可以训练的能力</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* 向下滚动提示 */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 text-xs tracking-widest hidden md:flex flex-col items-center gap-2">
            <span>SCROLL</span>
            <span className="block w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" style={{ animation: 'drop 1.6s ease-in-out infinite' }} />
            <style>{`@keyframes drop { 0%{transform:scaleY(0);transform-origin:top} 50%{transform:scaleY(1);transform-origin:top} 51%{transform-origin:bottom} 100%{transform:scaleY(0);transform-origin:bottom} }`}</style>
          </div>
        </header>

        {/* 跑马灯分割带 */}
        <div className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-3 select-none">
          <div className="whitespace-nowrap font-mono text-sm text-slate-500" style={{ animation: 'marquee 26s linear infinite', display: 'inline-block' }}>
            {Array(3).fill('TRANSLATION ✦ INTERPRETING ✦ AI AGENTS ✦ SKILLS ✦ RESEARCH ✦ GROWTH ✦ 罗小黑 ✦ 鸣潮·爱弥斯 ✦ ARCHERY ✦ ').map((s, i) => <span key={i}>{s}</span>)}
          </div>
          <style>{`@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-33.333%)} }`}</style>
        </div>

        {/* ===== 数据统计 ===== */}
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

        {/* ===== 方向 ===== */}
        <section id="direction" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="01" kicker="DIRECTION" title="我在走的方向" />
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

        {/* ===== 智能体作品集 ===== */}
        <section id="work" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="02" kicker="AI WORKS" title="智能体与 Skill 作品集" />
          <div className="grid md:grid-cols-2 gap-6">
            {agents.map((a, i) => (
              <Reveal key={a.name} delay={i * 100}>
                <div className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full overflow-hidden hover:border-white/25 hover:-translate-y-1 transition-all duration-300">
                  <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" style={{ background: i % 2 ? `${PINK}33` : `${GOLD}33` }} />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-3xl group-hover:scale-110 transition-transform">{a.icon}</span>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border" style={{ borderColor: a.status === '在用' ? '#4ade8066' : a.status === '迭代中' ? `${GOLD}66` : `${PINK}66`, color: a.status === '在用' ? '#4ade80' : a.status === '迭代中' ? GOLD : PINK }}>{a.status}</span>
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

        {/* ===== 时间线 ===== */}
        <section id="journey" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="03" kicker="JOURNEY" title="成长轨迹" />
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

        {/* ===== 荣誉 ===== */}
        <section id="honors" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="04" kicker="CREDENTIALS" title="能力与荣誉" />
          <Reveal>
            <div className="flex flex-wrap gap-3">
              {honors.map((h) => (
                <span key={h} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 hover:border-amber-200/50 hover:text-white hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all cursor-default">{h}</span>
              ))}
            </div>
            <p className="mt-7 text-sm text-slate-500 font-mono">toolbox: Trados · Office · AI 翻译与智能体平台</p>
          </Reveal>
        </section>

        {/* ===== 兴趣角落 ===== */}
        <section id="life" className="max-w-6xl mx-auto px-6 py-24">
          <SectionTitle no="05" kicker="OFF DUTY" title="工作之外的我" />
          <div className="grid md:grid-cols-3 gap-6">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full hover:bg-white/[0.06] transition-colors">
                <div className="text-3xl mb-4">🏹</div>
                <h3 className="font-serif-sc font-semibold text-white mb-2">射箭</h3>
                <p className="text-sm text-slate-400 leading-relaxed">射箭教会我的事：结果不在箭离弦之后，而在举弓之前的每一次呼吸里。</p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 h-full hover:bg-white/[0.06] transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif-sc font-semibold text-white mb-2">罗小黑战记</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">"我想和你在一起。" 温柔而坚定的故事，是疲惫时的充电桩。首页那只猫，就是致敬小黑——点它一下试试。</p>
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
                  <h3 className="font-serif-sc font-semibold mb-2" style={{ color: PINK }}>鸣潮 · 爱弥斯</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">"希望我让你感到骄傲，希望我没有让你失望。" 粉发少女的星辉与热忱——这个网站的粉色星光，来自她。</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== 名言 ===== */}
        <section className="max-w-4xl mx-auto px-6 py-28 text-center">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.3em] mb-8" style={{ color: GOLD }}>CREDO</p>
            <blockquote className="font-serif-sc text-2xl md:text-4xl font-bold text-white leading-relaxed">
              "语言是边界，<br />而我想做那个<span style={{ color: PINK }}>搭桥的人</span>。"
            </blockquote>
            <p className="mt-8 text-sm text-slate-500">—— 写在每一次翻译与每一行代码之前</p>
          </Reveal>
        </section>

        {/* ===== Footer ===== */}
        <footer className="relative border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="font-serif-sc text-white font-semibold text-xl">和我聊聊</p>
              <p className="text-sm text-slate-400 mt-2">翻译 · 智能体 · 科研合作，或者罗小黑和鸣潮。</p>
            </div>
            <div className="text-sm text-slate-400 space-y-1.5 font-mono">
              <p>✉ <a className="hover:text-white transition-colors" href="mailto:laneinterpreting@163.com">laneinterpreting@163.com</a></p>
              <p>◈ 紫金矿业 · 国际事业部综合处</p>
            </div>
          </div>
          <p className="text-center text-xs text-slate-600 pb-8">© 2026 李佳浩 Lane · 用 ❤ 与星辉搭建</p>
        </footer>
      </div>
    </div>
  )
}
