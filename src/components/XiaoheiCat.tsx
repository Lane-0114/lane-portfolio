import { useEffect, useRef, useState } from 'react'

/**
 * 罗小黑风格黑猫（还原版）：
 * - 超大圆头，约为身体的 2 倍宽
 * - 标志性超大圆眼（淡青色眼白 + 黑瞳），会眨、会跟随鼠标
 * - 小身体、细长尾巴摇摆
 * - 点击会跳起来"喵~"
 */
export default function XiaoheiCat({ size = 120, className = '' }: { size?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pupil, setPupil] = useState({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)
  const [meow, setMeow] = useState(false)

  const onClick = () => {
    setMeow(true)
    setTimeout(() => setMeow(false), 900)
  }

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const d = Math.hypot(dx, dy) || 1
      const max = 6
      setPupil({ x: (dx / d) * Math.min(max, d / 40), y: (dy / d) * Math.min(max, d / 40) })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    let t1: ReturnType<typeof setTimeout>, t2: ReturnType<typeof setTimeout>
    const loop = () => {
      t1 = setTimeout(() => {
        setBlink(true)
        t2 = setTimeout(() => {
          setBlink(false)
          loop()
        }, 140)
      }, 2200 + Math.random() * 3500)
    }
    loop()
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div ref={ref} className={`relative cursor-pointer ${className}`} style={{ width: size, height: size * 1.15 }} title="Click me — meow!" onClick={onClick}>
      {meow && (
        <span
          className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-pink-300/40 bg-black/85 px-3 py-1 text-xs text-pink-200 z-10"
          style={{ animation: 'meow-pop 0.9s ease-out forwards' }}
        >
          Meow~
          <style>{`@keyframes meow-pop { 0%{opacity:0;transform:translate(-50%,8px) scale(.7)} 20%{opacity:1;transform:translate(-50%,0) scale(1)} 80%{opacity:1} 100%{opacity:0;transform:translate(-50%,-10px)} }`}</style>
        </span>
      )}
      <div style={meow ? { animation: 'cat-hop 0.5s ease-out' } : undefined}>
        <style>{`@keyframes cat-hop { 0%,100%{transform:translateY(0)} 40%{transform:translateY(-14%)} }`}</style>
        <svg viewBox="0 0 220 250" width="100%" height="100%">
          {/* 细长尾巴（罗小黑标志性） */}
          <path
            d="M 150 215 Q 200 205 205 160 Q 208 140 196 132"
            stroke="#101018" strokeWidth="11" fill="none" strokeLinecap="round"
            style={{ transformOrigin: '150px 215px', animation: 'tail-sway 3s ease-in-out infinite' }}
          />
          {/* 小身体（头身的反差萌） */}
          <ellipse cx="105" cy="222" rx="46" ry="26" fill="#101018" />
          {/* 耳朵：大而挺 */}
          <path d="M 42 68 L 22 4 L 88 34 Z" fill="#101018" />
          <path d="M 178 68 L 198 4 L 132 34 Z" fill="#101018" />
          <path d="M 47 56 L 35 18 L 74 38 Z" fill="#2e2e3c" />
          <path d="M 173 56 L 185 18 L 146 38 Z" fill="#2e2e3c" />
          {/* 超大圆头 */}
          <circle cx="110" cy="105" r="82" fill="#101018" />
          {/* 标志性大眼：淡青色大眼白 */}
          <ellipse cx="76" cy="102" rx="24" ry={blink ? 2 : 26} fill="#d9f2e4" style={{ transition: 'ry 0.08s' }} />
          <ellipse cx="144" cy="102" rx="24" ry={blink ? 2 : 26} fill="#d9f2e4" style={{ transition: 'ry 0.08s' }} />
          {!blink && (
            <>
              {/* 大黑瞳 */}
              <circle cx={76 + pupil.x} cy={102 + pupil.y} r="11" fill="#0a0a0a" />
              <circle cx={144 + pupil.x} cy={102 + pupil.y} r="11" fill="#0a0a0a" />
              {/* 高光 */}
              <circle cx={71 + pupil.x} cy={96 + pupil.y} r="3.4" fill="#fff" />
              <circle cx={139 + pupil.x} cy={96 + pupil.y} r="3.4" fill="#fff" />
              <circle cx={81 + pupil.x} cy={107 + pupil.y} r="1.6" fill="#ffffffaa" />
              <circle cx={149 + pupil.x} cy={107 + pupil.y} r="1.6" fill="#ffffffaa" />
            </>
          )}
          {/* 小鼻子与嘴 */}
          <path d="M 105 148 L 115 148 L 110 156 Z" fill="#3d3d4e" />
          <path d="M 110 156 Q 110 163 100 164 M 110 156 Q 110 163 120 164" stroke="#3d3d4e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* 小爪子 */}
          <ellipse cx="82" cy="245" rx="13" ry="5" fill="#181824" />
          <ellipse cx="128" cy="245" rx="13" ry="5" fill="#181824" />
          <style>{`@keyframes tail-sway { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(8deg)} }`}</style>
        </svg>
      </div>
    </div>
  )
}
