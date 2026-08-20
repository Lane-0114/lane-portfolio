import { useMemo } from 'react'

/** 爱弥斯粉发大头娃娃（单个 SVG） */
function AemeathChibi({ size = 64 }: { size?: number }) {
  return (
    <svg viewBox="0 0 120 130" width={size} height={size * (130 / 120)}>
      {/* 大头 */}
      <circle cx="60" cy="58" r="44" fill="#ffe9f0" />
      {/* 粉色长发（盖住头顶与两侧） */}
      <path d="M 16 58 Q 10 8 60 8 Q 110 8 104 58 L 104 96 Q 100 104 94 96 L 94 60 Q 92 30 60 28 Q 28 30 26 60 L 26 96 Q 20 104 16 96 Z" fill="#f7a8c8" />
      {/* 刘海 */}
      <path d="M 24 50 Q 40 26 60 26 Q 80 26 96 50 Q 82 38 74 46 Q 66 34 60 40 Q 54 34 46 46 Q 38 38 24 50 Z" fill="#f7a8c8" />
      {/* 发梢高光 */}
      <path d="M 22 70 Q 24 88 22 96" stroke="#fbcfe0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 98 70 Q 96 88 98 96" stroke="#fbcfe0" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* 星星发饰（星炬学院） */}
      <path d="M 88 18 L 91 26 L 99 27 L 93 32 L 95 40 L 88 35 L 81 40 L 83 32 L 77 27 L 85 26 Z" fill="#ffd97a" stroke="#e8b84e" strokeWidth="1" />
      {/* 大眼睛（热熔粉紫瞳） */}
      <ellipse cx="45" cy="62" rx="8" ry="10" fill="#7c3a6e" />
      <ellipse cx="75" cy="62" rx="8" ry="10" fill="#7c3a6e" />
      <ellipse cx="45" cy="64" rx="4.5" ry="6" fill="#c94f8f" />
      <ellipse cx="75" cy="64" rx="4.5" ry="6" fill="#c94f8f" />
      <circle cx="42" cy="58" r="2.6" fill="#fff" />
      <circle cx="72" cy="58" r="2.6" fill="#fff" />
      {/* 腮红与笑 */}
      <ellipse cx="34" cy="76" rx="6" ry="3.4" fill="#f9a8d4" opacity="0.7" />
      <ellipse cx="86" cy="76" rx="6" ry="3.4" fill="#f9a8d4" opacity="0.7" />
      <path d="M 54 76 Q 60 83 66 76" stroke="#b3547e" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* 电子幽灵的半透光环 */}
      <ellipse cx="60" cy="112" rx="26" ry="7" fill="#f9a8d4" opacity="0.25" />
    </svg>
  )
}

/**
 * 若干只爱弥斯大头娃娃在背景四处飘荡：
 * 固定定位、半透明、缓慢漂浮 + 轻轻自旋
 */
export default function AemeathFloaters({ count = 5 }: { count?: number }) {
  const floaters = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: 6 + Math.random() * 88,
        top: 8 + Math.random() * 84,
        size: 44 + Math.random() * 34,
        dur: 12 + Math.random() * 10,
        delay: -Math.random() * 12,
        opacity: 0.16 + Math.random() * 0.14,
        dir: Math.random() < 0.5 ? 'alternate' : 'alternate-reverse',
      })),
    [count]
  )
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      {floaters.map((f) => (
        <div
          key={f.id}
          className="absolute"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            opacity: f.opacity,
            filter: 'drop-shadow(0 0 10px #f9a8d455)',
            animation: `aemeath-drift ${f.dur}s ease-in-out ${f.delay}s infinite ${f.dir}`,
          }}
        >
          <AemeathChibi size={f.size} />
        </div>
      ))}
      <style>{`
        @keyframes aemeath-drift {
          0%   { transform: translate(0, 0) rotate(-6deg) }
          25%  { transform: translate(26px, -30px) rotate(4deg) }
          50%  { transform: translate(-14px, -52px) rotate(-3deg) }
          75%  { transform: translate(-34px, -18px) rotate(6deg) }
          100% { transform: translate(0, 0) rotate(-6deg) }
        }
      `}</style>
    </div>
  )
}
