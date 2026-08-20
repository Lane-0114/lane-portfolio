import { useEffect, useRef, useState } from 'react'

/** 滚动进入视口时淡入上移 */
export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current!
    const ob = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShow(true); ob.disconnect() } },
      { threshold: 0.15 }
    )
    ob.observe(el)
    return () => ob.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.8s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 0.8s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/** 打字机轮播标语 */
export function Typewriter({ phrases, className = '' }: { phrases: string[]; className?: string }) {
  const [text, setText] = useState('')
  useEffect(() => {
    let pi = 0, ci = 0, del = false, timer: ReturnType<typeof setTimeout>
    const step = () => {
      const p = phrases[pi]
      if (!del) {
        ci++
        setText(p.slice(0, ci))
        if (ci === p.length) { del = true; timer = setTimeout(step, 1800); return }
        timer = setTimeout(step, 70)
      } else {
        ci--
        setText(p.slice(0, ci))
        if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; timer = setTimeout(step, 400); return }
        timer = setTimeout(step, 32)
      }
    }
    timer = setTimeout(step, 500)
    return () => clearTimeout(timer)
  }, [phrases])
  return (
    <span className={className}>
      {text}
      <span className="inline-block w-[2px] h-[1em] align-[-0.15em] ml-0.5 bg-current animate-pulse" />
    </span>
  )
}

/** 鼠标 3D 倾斜卡片 */
export function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tf, setTf] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)')
  return (
    <div
      ref={ref}
      className={className}
      style={{ transform: tf, transition: 'transform 0.25s ease-out', transformStyle: 'preserve-3d' }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 12
        setTf(`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`)
      }}
      onMouseLeave={() => setTf('perspective(900px) rotateX(0deg) rotateY(0deg)')}
    >
      {children}
    </div>
  )
}

/** 顶部滚动进度条 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1)
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left"
      style={{ background: 'linear-gradient(90deg, #e0b873, #f9a8d4, #a78bfa)', transform: 'scaleX(0)' }}
    />
  )
}

/** 跟随鼠标的光晕 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.transform = `translate(${e.clientX - 160}px, ${e.clientY - 160}px)`
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed top-0 left-0 z-[5] h-80 w-80 rounded-full opacity-20 blur-3xl hidden md:block"
      style={{ background: 'radial-gradient(circle, #f9a8d4 0%, #7c3aed 45%, transparent 70%)', transition: 'transform 0.12s linear' }}
      aria-hidden
    />
  )
}

/** 滚动到视口时计数动画 */
export function CountUp({ to, suffix = '', duration = 1400, className = '' }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current!
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      ob.disconnect()
      const t0 = performance.now()
      const step = (t: number) => {
        const p = Math.min((t - t0) / duration, 1)
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, { threshold: 0.4 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [to, duration])
  return <span ref={ref} className={className}>{val}{suffix}</span>
}
