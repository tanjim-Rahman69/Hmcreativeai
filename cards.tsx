import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { clamp } from './shared'
import { CATEGORIES, type Category } from './data/services'

import { VISUALS } from './visuals'
/* one bright palette per service: a = bright accent, b = mid, d1/d2 = deep body tones */
const PAL: Record<string, { a: string; b: string; d1: string; d2: string }> = {
  'digital-marketing': { a: '#ff4d6d', b: '#c3123f', d1: '#3a0716', d2: '#17030a' },
  'graphic-design': { a: '#b45cff', b: '#6a1fd0', d1: '#25103f', d2: '#0f0620' },
  'video-production': { a: '#ffae2e', b: '#e0620f', d1: '#3d1c06', d2: '#170a02' },
  'web-development': { a: '#35b0ff', b: '#1561d6', d1: '#0b2347', d2: '#050f22' },
  'ecommerce-growth': { a: '#2fe0a0', b: '#0b9a6b', d1: '#07352a', d2: '#031610' },
  'ai-automation': { a: '#ff5ce0', b: '#c01fa6', d1: '#3a0b36', d2: '#16041a' },
}
const CHIPS: Record<string, string[]> = {
  'digital-marketing': ['Social Media', 'Paid Ads', 'SEO', 'Email & SMS'], 'graphic-design': ['Brand Identity', 'Social Creatives', 'Print', 'Retouching'],
  'video-production': ['Reels & Shorts', 'Commercial Ads', 'Motion Graphics', 'AI Video'], 'web-development': ['E-commerce Stores', 'Websites', 'Landing Pages', 'Support'],
  'ecommerce-growth': ['Marketplaces', 'Inventory', 'CRO', 'Analytics'], 'ai-automation': ['AI Content', 'Chatbots', 'Workflows'],
}

/* ───── 3D card ───── */
const Card = memo(function Card({ i, pos, cat, cw, ch, active, onSelect, onOpen }: { i: number; pos: MotionValue<number>; cat: Category; cw: number; ch: number; active: boolean; onSelect: (i: number) => void; onOpen: (id: string) => void }) {
  const T = useTransform(pos, (v) => {
    const d = i - v, a = Math.abs(d), s = Math.sign(d)
    const x = s * (Math.min(a, 1) * cw * 0.78 + Math.max(0, Math.min(a, 2.5) - 1) * cw * 0.32)
    return `translate3d(${x}px,0,${-Math.min(a, 2.5) * 160}px) rotateY(${Math.max(-48, Math.min(48, -d * 38))}deg) scale(${1 - Math.min(a, 2.5) * 0.08})`
  })
  const O = useTransform(pos, (v) => { const d = Math.abs(i - v); return Math.max(0.1, 1 - Math.min(d, 2.5) * 0.36) * Math.min(1, Math.max(0, 3.2 - d)) })
  const DIM = useTransform(pos, (v) => Math.min(Math.abs(i - v), 2) * 0.2)
  const Z = useTransform(pos, (v) => 100 - Math.round(Math.abs(i - v) * 10))
  const inner = useRef<HTMLDivElement>(null), raf = useRef(0), pt = useRef({ x: 0.5, y: 0.5 })
  const Visual = VISUALS[cat.id], P = PAL[cat.id]
  const apply = () => {
    raf.current = 0; const s = inner.current?.style; if (!s) return
    const { x, y } = pt.current
    s.setProperty('--mx', `${x * 100}%`); s.setProperty('--my', `${y * 100}%`); s.setProperty('--rx', `${(0.5 - y) * 10}deg`); s.setProperty('--ry', `${(x - 0.5) * 12}deg`)
    s.setProperty('--px', String((x - 0.5) * 2)); s.setProperty('--py', String((y - 0.5) * 2))
  }
  const move = (e: React.PointerEvent) => {
    if (!active || !inner.current) return
    const r = inner.current.getBoundingClientRect()
    pt.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
    if (!raf.current) raf.current = requestAnimationFrame(apply)
  }
  const leave = () => { pt.current = { x: 0.5, y: 0.5 }; if (!raf.current) raf.current = requestAnimationFrame(apply); inner.current?.style.setProperty('--my', '-20%') }
  useEffect(() => { if (!active) leave() }, [active])
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  const vars = { '--a': P.a, '--b': P.b, '--d1': P.d1, '--d2': P.d2 } as React.CSSProperties
  return (
    <motion.div className="pointer-events-auto absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ width: cw, height: ch, marginLeft: -cw / 2, marginTop: -ch / 2, transform: T, opacity: O, zIndex: Z } as unknown as React.ComponentProps<typeof motion.div>['style']}>
      <div ref={inner} data-active={active ? '1' : '0'} onPointerMove={move} onPointerLeave={leave} onClick={() => (active ? onOpen(cat.id) : onSelect(i))} role="button" tabIndex={0}
        className={`group card-in surf-dark relative h-full w-full cursor-pointer overflow-hidden rounded-[28px] border text-left ${active ? '' : 'card-idle'}`}
        style={{ ...vars, transform: 'perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))', borderColor: `color-mix(in srgb,${P.a} 45%,transparent)`,
          background: `linear-gradient(165deg,color-mix(in srgb,${P.a} 22%,transparent),transparent 42%),linear-gradient(180deg,color-mix(in srgb,${P.b} 46%,${P.d1}) 0%,color-mix(in srgb,${P.b} 14%,${P.d2}) 100%)`,
          boxShadow: `var(--sh-card), 0 1px 0 rgba(255,255,255,.35) inset, 0 0 80px -26px ${P.a}` }}>
        <Visual />
        <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(to bottom,transparent 46%,rgba(0,0,0,.35) 70%,rgba(0,0,0,.72) 100%)' }} />
        <span className="tight absolute left-4 top-3 text-sm text-white/80">{cat.no}</span>
        <span className="absolute right-4 top-3 rounded-full border border-white/25 bg-black/30 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white/90">{cat.services.length} SERVICES</span>
        <div className="par pointer-events-none absolute inset-x-4 top-[55%] flex flex-wrap justify-center gap-x-2 gap-y-2.5" style={{ '--d': 12 } as React.CSSProperties}>
          {CHIPS[cat.id].map((c, n) => (
            <span key={c} className="chip pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/30 bg-white/[.14] py-1.5 pl-1.5 pr-3 text-[12px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.6)] backdrop-blur-[2px]" style={{ animation: `floaty ${3.6 + n * 0.5}s ${n * 0.4}s infinite`, marginTop: n % 2 ? 6 : 0 }}>
              <i className="tight grid h-5 w-5 place-items-center rounded-full text-[10px] text-black/80" style={{ background: P.a }}>{n + 1}</i>{c}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-5 bottom-4 sm:inset-x-6">
          <h3 className="hv text-[clamp(1rem,1.5vw,1.25rem)]">{cat.title}</h3>
          <div className="mt-2.5 flex items-center justify-between text-[13px] font-semibold">
            <span style={{ color: P.a }}>View details</span>
            <span className="mag grid h-8 w-8 place-items-center rounded-full font-bold text-black/80" style={{ background: P.a }}>→</span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(420px circle at var(--mx,50%) var(--my,-20%),rgba(255,255,255,.2),transparent 45%)' }} />
        <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: DIM, background: P.d2 }} />
        {active && <div className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animation: 'sheen 5s 1s ease-in-out infinite' }} />}
      </div>
    </motion.div>
  )
})

/* ───── Gallery: normal page flow, swipe / arrows / dots to browse (no scroll lock) ───── */
export function Gallery({ heading }: { heading: ReactNode }) {
  const N = CATEGORIES.length, sec = useRef<HTMLElement>(null), idxRef = useRef(0), [idx, setIdx] = useState(0)
  const target = useMotionValue(0), pos = useSpring(target, { stiffness: 140, damping: 24, mass: 0.8 })
  useMotionValueEvent(pos, 'change', (v) => { const r = clamp(Math.round(v), 0, N - 1); if (r !== idxRef.current) { idxRef.current = r; setIdx(r) } })
  const [dim, setDim] = useState({ cw: 400, ch: 560 })
  useEffect(() => {
    const el = sec.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { document.documentElement.dataset.busy = e.isIntersecting ? '1' : '0'; el.setAttribute('data-paused', e.isIntersecting ? '0' : '1') }, { threshold: 0.15 }); io.observe(el)
    return () => { io.disconnect(); document.documentElement.dataset.busy = '0' }
  }, [])
  useEffect(() => {
    let lw = window.innerWidth, set = false
    const f = () => { if (set && window.innerWidth === lw && window.matchMedia('(pointer:coarse)').matches) return; lw = window.innerWidth; set = true; setDim({ cw: Math.min(410, Math.max(250, window.innerWidth * 0.76)), ch: Math.min(590, Math.max(430, window.innerHeight * 0.62)) }) }
    f(); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f)
  }, [])
  const go = useCallback((n: number) => { target.set(clamp(n, 0, N - 1)) }, [N, target])
  const open = useCallback((id: string) => { window.location.hash = '#/' + id }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { const r = sec.current?.getBoundingClientRect(); if (!r || r.top > window.innerHeight * 0.5 || r.bottom < window.innerHeight * 0.5) return; if (e.key === 'ArrowRight') go(idxRef.current + 1); if (e.key === 'ArrowLeft') go(idxRef.current - 1) }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [go])
  const d = useRef({ x: 0, y: 0, moved: false })
  const arrow = (dir: number, side: string) => (
    <button aria-label={dir > 0 ? 'Next' : 'Previous'} onClick={() => go(idx + dir)} disabled={dir > 0 ? idx >= N - 1 : idx <= 0}
      className={`absolute top-1/2 z-[300] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/30 text-lg surf-dark transition hover:scale-110 hover:bg-white/20 disabled:opacity-25 disabled:hover:scale-100 ${side}`}>{dir > 0 ? '→' : '←'}</button>
  )
  return (
    <section ref={sec} id="services" className="relative h-svh min-h-[640px] overflow-hidden">
      <div className="absolute inset-x-0 top-[11vh] z-10 px-5 text-center">{heading}</div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[9vh] top-[20vh] touch-pan-y [perspective:1700px] [transform-style:preserve-3d]"
        onPointerDown={(e) => { d.current = { x: e.clientX, y: e.clientY, moved: false } }}
        onPointerMove={(e) => { if (Math.abs(e.clientX - d.current.x) > 12) d.current.moved = true }}
        onPointerUp={(e) => { const dx = e.clientX - d.current.x, dy = e.clientY - d.current.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) go(idxRef.current - Math.sign(dx)) }}
        onClickCapture={(e) => { if (d.current.moved) { e.stopPropagation(); d.current.moved = false } }}>
        {CATEGORIES.map((c, i) => <Card key={c.id} i={i} pos={pos} cat={c} cw={dim.cw} ch={dim.ch} active={i === idx} onSelect={go} onOpen={open} />)}
      </div>
      {arrow(-1, 'left-[3vw]')}{arrow(1, 'right-[3vw]')}
      <div className="absolute inset-x-0 bottom-[3.5vh] z-10 flex items-center justify-center gap-2">
        {CATEGORIES.map((c, i) => <button key={c.id} aria-label={c.title} onClick={() => go(i)} className="h-1.5 rounded-full transition-all duration-500" style={{ width: i === idx ? 28 : 8, background: i === idx ? 'var(--ink)' : 'color-mix(in srgb,var(--ink) 30%,transparent)' }} />)}
        <span className="tight ml-3 text-xs" style={{ color: 'color-mix(in srgb,var(--ink) 60%,transparent)' }}>{String(idx + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
      </div>
    </section>
  )
}
