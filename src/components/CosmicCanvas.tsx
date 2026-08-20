import { useEffect, useRef } from 'react'

interface Star { x: number; y: number; z: number; r: number; tw: number; pink: boolean }
interface Meteor { x: number; y: number; vx: number; vy: number; life: number; max: number }

/**
 * 动态宇宙画布：
 * - 三层视差星空（随鼠标漂移）
 * - 星星闪烁
 * - 周期性流星划过
 * - 近距离星星之间连成星座线
 */
export default function CosmicCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = 0, H = 0, raf = 0
    let stars: Star[] = []
    let meteors: Meteor[] = []
    let nextMeteor = 120

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.clientWidth; H = canvas.clientHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.floor((W * H) / 6500)
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        z: Math.random(),               // 0 远 1 近
        r: Math.random() * 1.6 + 0.4,
        tw: Math.random() * Math.PI * 2,
        pink: Math.random() < 0.4,
      }))
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }
    }
    window.addEventListener('mousemove', onMove)

    let t = 0
    const tick = () => {
      t++
      ctx.clearRect(0, 0, W, H)
      const mx = (mouse.current.x - 0.5), my = (mouse.current.y - 0.5)

      // 星星
      for (const s of stars) {
        const px = s.x - mx * 40 * s.z
        const py = s.y - my * 40 * s.z
        s.tw += 0.03 + s.z * 0.03
        const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.tw)) * (0.4 + 0.6 * s.z)
        ctx.beginPath()
        ctx.arc(px, py, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.pink ? `rgba(249,168,212,${a})` : `rgba(240,220,180,${a})`
        ctx.fill()
        if (s.z > 0.85) {
          ctx.beginPath()
          ctx.arc(px, py, s.r * 3, 0, Math.PI * 2)
          ctx.fillStyle = s.pink ? `rgba(249,168,212,${a * 0.12})` : `rgba(240,220,180,${a * 0.12})`
          ctx.fill()
        }
      }

      // 星座连线（近景星）
      const near = stars.filter((s) => s.z > 0.7)
      for (let i = 0; i < near.length; i++) {
        for (let j = i + 1; j < near.length; j++) {
          const a = near[i], b = near[j]
          const ax = a.x - mx * 40 * a.z, ay = a.y - my * 40 * a.z
          const bx = b.x - mx * 40 * b.z, by = b.y - my * 40 * b.z
          const d = Math.hypot(ax - bx, ay - by)
          if (d < 110) {
            ctx.strokeStyle = `rgba(200,180,255,${(1 - d / 110) * 0.14})`
            ctx.lineWidth = 0.6
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke()
          }
        }
      }

      // 流星
      if (t >= nextMeteor) {
        t = 0
        nextMeteor = 240 + Math.random() * 400
        const ang = Math.PI * (0.72 + Math.random() * 0.12)
        const sp = 6 + Math.random() * 4
        meteors.push({
          x: Math.random() * W * 0.7 + W * 0.2, y: -20,
          vx: Math.cos(ang) * sp, vy: -Math.sin(ang) * sp,
          life: 0, max: 60 + Math.random() * 30,
        })
      }
      meteors = meteors.filter((m) => m.life < m.max)
      for (const m of meteors) {
        m.life++; m.x += m.vx; m.y += m.vy
        const fade = 1 - m.life / m.max
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12)
        grad.addColorStop(0, `rgba(255,240,250,${0.9 * fade})`)
        grad.addColorStop(1, 'rgba(249,168,212,0)')
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.6
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12); ctx.stroke()
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} aria-hidden />
}
