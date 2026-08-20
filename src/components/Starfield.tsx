import { useMemo } from 'react'

/** 爱弥斯「星辉」背景：粉色与金色星光缓缓闪烁漂移 */
export default function Starfield({ count = 70 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.4 + 0.8,
        delay: Math.random() * 6,
        dur: 3 + Math.random() * 5,
        pink: Math.random() < 0.45,
      })),
    [count]
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            background: s.pink ? '#f9a8d4' : '#f5d7a1',
            boxShadow: s.pink ? '0 0 6px 1px #f9a8d488' : '0 0 6px 1px #f5d7a166',
            animation: `star-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
      <style>{`@keyframes star-twinkle { 0%,100%{opacity:.15;transform:translateY(0)} 50%{opacity:1;transform:translateY(-6px)} }`}</style>
    </div>
  )
}
