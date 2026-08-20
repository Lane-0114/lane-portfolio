import { useEffect, useRef, useState } from 'react'

/**
 * 罗小黑风格的黑猫伙伴：
 * - 眼睛会眨
 * - 瞳孔跟随鼠标
 * - 尾巴摇摆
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
      const max = 5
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
        }, 150)
      }, 2000 + Math.random() * 3500)
    }
    loop()
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div ref={ref} className={`relative cursor-pointer ${className}`} style={{ width: size, height: size }} title="点我喵一声" onClick={onClick}>
      {meow && (
        <span
          className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-pink-300/40 bg-black/80 px-3 py-1 text-xs text-pink-200"
          style={{ animation: 'meow-pop 0.9s ease-out forwards' }}
        >
          喵~
          <style>{`@keyframes meow-pop { 0%{opacity:0;transform:translate(-50%,8px) scale(.7)} 20%{opacity:1;transform:translate(-50%,0) scale(1)} 80%{opacity:1} 100%{opacity:0;transform:translate(-50%,-10px)} }`}</style>
        </span>
      )}
      <div style={meow ? { animation: 'cat-hop 0.5s ease-out' } : undefined}>
        <style>{`@keyframes cat-hop { 0%,100%{transform:translateY(0)} 40%{transform:translateY(-14%)} }`}</style>
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        {/* 尾巴 */}
        <path
          d="M 155 150 Q 195 140 190 95"
          stroke="#14141c" strokeWidth="16" fill="none" strokeLinecap="round"
          style={{ transformOrigin: '155px 150px', animation: 'tail-sway 3s ease-in-out infinite' }}
        />
        {/* 身体 */}
        <ellipse cx="100" cy="150" rx="62" ry="45" fill="#14141c" />
        {/* 耳朵 */}
        <path d="M 45 62 L 30 8 L 82 38 Z" fill="#14141c" />
        <path d="M 155 62 L 170 8 L 118 38 Z" fill="#14141c" />
        <path d="M 49 52 L 41 22 L 70 40 Z" fill="#3d3d4d" />
        <path d="M 151 52 L 159 22 L 130 40 Z" fill="#3d3d4d" />
        {/* 头 */}
        <circle cx="100" cy="80" r="58" fill="#14141c" />
        {/* 眼白（罗小黑标志性大眼睛） */}
        <ellipse cx="76" cy="76" rx="16" ry={blink ? 1.5 : 17} fill="#e8f4e8" style={{ transition: 'ry 0.08s' }} />
        <ellipse cx="124" cy="76" rx="16" ry={blink ? 1.5 : 17} fill="#e8f4e8" style={{ transition: 'ry 0.08s' }} />
        {!blink && (
          <>
            <circle cx={76 + pupil.x} cy={76 + pupil.y} r="7" fill="#0a0a0a" />
            <circle cx={124 + pupil.x} cy={76 + pupil.y} r="7" fill="#0a0a0a" />
            <circle cx={73 + pupil.x} cy={72 + pupil.y} r="2.2" fill="#fff" />
            <circle cx={121 + pupil.x} cy={72 + pupil.y} r="2.2" fill="#fff" />
          </>
        )}
        {/* 鼻子和嘴 */}
        <path d="M 96 104 L 104 104 L 100 110 Z" fill="#4a4a5a" />
        <path d="M 100 110 Q 100 116 92 117 M 100 110 Q 100 116 108 117" stroke="#4a4a5a" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* 胡须 */}
        <g stroke="#3a3a48" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
          <path d="M 40 95 L 12 90" /><path d="M 40 104 L 14 106" />
          <path d="M 160 95 L 188 90" /><path d="M 160 104 L 186 106" />
        </g>
        {/* 小爪子 */}
        <ellipse cx="72" cy="192" rx="14" ry="7" fill="#1c1c26" />
        <ellipse cx="128" cy="192" rx="14" ry="7" fill="#1c1c26" />
      </svg>
      <style>{`@keyframes tail-sway { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(9deg)} }`}</style>
      </div>
    </div>
  )
}
