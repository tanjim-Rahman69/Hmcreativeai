import type { CSSProperties, ReactNode } from 'react'

const social = import.meta.glob<string>('./assets/social/*.webp', { eager: true, query: '?url', import: 'default' })
const logo = (n: string) => social[`./assets/social/${n}.webp`]
if (typeof window !== 'undefined') Object.values(social).forEach((u) => { new Image().src = u })

/* depth layer: moves with the pointer on the front card only */
const Par = ({ d = 10, children }: { d?: number; children: ReactNode }) => <div className="par pointer-events-none absolute inset-0" style={{ '--d': d } as CSSProperties}>{children}</div>
const A = (n: string, d = 0, dur = 5, extra = '') => ({ animation: `${n} ${dur}s ${d}s ${extra || 'infinite'}` })
const cv = (o: Record<string, string | number>) => o as CSSProperties
const pill = 'absolute whitespace-nowrap rounded-full px-[2.6cqw] py-[1cqw] font-semibold'
const fs = { fontSize: 'clamp(8px,2.9cqw,12px)' }

/* glossy extruded app tile (icon image) */
const Tile = ({ n, size, style, edge = '#0a3d62', pad = 0, bg }: { n: string; size: string; style: CSSProperties; edge?: string; pad?: number; bg?: string }) => (
  <div className="tile3d absolute" style={{ width: size, height: size, ['--edge' as string]: edge, background: bg, ...style }}>
    <img src={logo(n)} alt="" decoding="sync" draggable={false} className="h-full w-full object-cover" style={{ padding: pad }} />
  </div>
)

/* ───── 01 · Digital marketing — glossy social icons orbiting, leads popping, growth line ───── */
const V1 = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(75% 90% at 28% 42%,#14566e 0%,#0a2c3d 46%,#04111b 100%)' }}>
    <div className="vis absolute inset-x-0 top-0 h-[56%]" style={{ WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' }}>
    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(rgba(150,230,255,.5) 1px,transparent 1px)', backgroundSize: '14px 14px' }} />
    <Par d={10}>
      <div className="absolute" style={{ left: '7%', top: '9%', width: '52cqw', height: '52cqw' }}>
        <i className="absolute inset-[3%] rounded-full border border-dashed border-cyan-200/40" style={A('spin', 0, 22, 'linear infinite')} />
        <i className="absolute inset-[16%] rounded-full border border-cyan-200/20" />
        <div className="absolute inset-0" style={A('spin', 0, 14, 'linear infinite')}>
          <div className="absolute left-1/2 top-[3%] -ml-[6.5cqw] -mt-[6.5cqw]" style={A('spinrev', 0, 14, 'linear infinite')}>
            <Tile n="facebook" size="13cqw" style={{ position: 'relative' }} edge="#0b3a8a" />
          </div>
        </div>
        <Tile n="instagram" size="27cqw" edge="#7a1457" style={{ left: '50%', top: '50%', marginLeft: '-13.5cqw', marginTop: '-13.5cqw', rotate: '-7deg', ...A('floaty', 0, 4.2) }} />
      </div>
    </Par>
    <Par d={20}><Tile n="youtube" size="17cqw" edge="#7d0b12" style={{ right: '9%', top: '13%', rotate: '10deg', ...A('floaty', 0.9, 4.8) }} /></Par>
    <Par d={26}>
      <span className={pill} style={{ ...fs, right: '6%', top: '47%', background: 'rgba(255,255,255,.92)', color: '#06303f', ...A('pop2', 0, 6) }}>＋ New lead</span>
      <span className={pill} style={{ ...fs, right: '24%', top: '60%', background: '#ff4d6d', color: '#fff', ...A('pop2', 2, 6) }}>♥ Liked</span>
      <span className={pill} style={{ ...fs, left: '8%', top: '66%', background: 'rgba(8,36,52,.8)', color: '#bff3ff', border: '1px solid rgba(150,230,255,.4)', ...A('pop2', 4, 6) }}>● Ad live</span>
    </Par>
    <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[34%] w-full">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fe3ff" stopOpacity=".5" /><stop offset="1" stopColor="#5fe3ff" stopOpacity="0" /></linearGradient></defs>
      <path d="M0 52 C40 50 60 38 100 40 S160 22 200 18 S260 8 300 4 V60 H0Z" fill="url(#g1)" style={A('fadeloop', 0, 5)} />
      <path d="M0 52 C40 50 60 38 100 40 S160 22 200 18 S260 8 300 4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray="1" style={A('draw', 0, 5)} />
    </svg>
    </div>
  </div>
)

/* ───── 02 · Graphic design — bold type, pen path, floating tool tiles ───── */
const ToolTile = ({ style, c, children }: { style: CSSProperties; c: string; children: ReactNode }) => (
  <div className="absolute grid place-items-center rounded-[22%]" style={{ width: '12cqw', height: '12cqw', background: 'linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.04))', border: '1px solid rgba(255,255,255,.35)', boxShadow: `0 0 4cqw -1cqw ${c}, inset 0 1px 0 rgba(255,255,255,.5), 0 3cqw 4cqw -1cqw rgba(0,0,0,.5)`, color: c, ...style }}>{children}</div>
)
const svgp = { width: '58%', height: '58%', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const V2 = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(60% 70% at 85% 15%,#5b1fd0 0%,transparent 60%),radial-gradient(55% 60% at 10% 100%,#ff6a1f 0%,transparent 62%),linear-gradient(160deg,#1a0a3a,#0b0620 70%)' }}>
    <div className="vis absolute inset-x-0 top-0 h-[56%]" style={{ WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' }}>
    <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.25) 1px,transparent 1px)', backgroundSize: '18px 18px' }} />
    <Par d={8}>
      <div className="absolute inset-x-0 top-[30%] text-center" style={{ rotate: '-5deg' }}>
        <div className="hv" style={{ fontSize: '19cqw', lineHeight: 0.9, letterSpacing: '-.02em', background: 'linear-gradient(100deg,#ffb347 0%,#ff4d8d 35%,#b45cff 55%,#ffb347 80%)', backgroundSize: '250% 100%', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 .6cqw 0 rgba(0,0,0,.55)) drop-shadow(0 2cqw 2.4cqw rgba(0,0,0,.45))', animation: 'sweep 6s linear infinite' }}>Design</div>
      </div>
    </Par>
    <svg viewBox="0 0 300 170" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <path d="M26 138 C70 70 120 70 150 118 S236 150 278 62" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="2" strokeLinecap="round" pathLength={1} strokeDasharray="1" style={A('draw', 0, 5.5)} />
      {[[26, 138], [150, 118], [278, 62]].map(([x, y], i) => <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill="#fff" stroke="#b45cff" strokeWidth="1.6" style={{ transformBox: 'fill-box', transformOrigin: 'center', ...A('pop', i * 0.9, 5.5) }} />)}
    </svg>
    <Par d={18}>
      <ToolTile c="#ff9a3d" style={{ left: '4%', top: '16%', ...A('floaty', 0, 4) }}><svg {...svgp}><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z" /></svg></ToolTile>
      <ToolTile c="#5fd0ff" style={{ right: '5%', top: '17%', ...A('floaty', 0.7, 4.4) }}><svg {...svgp}><path d="M12 2l10 5-10 5L2 7z" /><path d="M2 12l10 5 10-5" /><path d="M2 17l10 5 10-5" /></svg></ToolTile>
      <ToolTile c="#ff6fb5" style={{ left: '9%', bottom: '10%', ...A('floaty', 1.2, 4.2) }}><svg {...svgp}><path d="M4 7V4h16v3" /><path d="M9 20h6" /><path d="M12 4v16" /></svg></ToolTile>
    </Par>
    <Par d={24}><div className="absolute bottom-[9%] right-[7%] flex gap-[1.6cqw]">
      {['#ff9a3d', '#ff4d8d', '#b45cff', '#5fd0ff'].map((c, i) => <i key={c} className="block rounded-full" style={{ width: '6.5cqw', height: '6.5cqw', background: c, border: '1px solid rgba(255,255,255,.55)', boxShadow: `0 0 3cqw -.5cqw ${c}`, ...A('floaty', i * 0.3, 3.6) }} />)}
    </div></Par>
    </div>
  </div>
)

/* ───── 03 · Video production — floating product shot, orbiting fruit, timeline ───── */
const Slice = ({ size, rad, dur, delay, tone }: { size: string; rad: string; dur: number; delay: number; tone: string }) => (
  <div className="absolute left-1/2 top-[52%]" style={{ width: 0, height: 0, ...A('slice', delay, dur, 'linear infinite'), ['--rad' as string]: rad }}>
    <i className="absolute block rounded-full" style={{ width: size, height: size, marginLeft: `calc(${size} / -2)`, marginTop: `calc(${size} / -2)`, background: `radial-gradient(circle,#fff6d6 0 16%,${tone} 17% 100%)`, boxShadow: `inset 0 0 0 .7cqw ${tone}, 0 1.4cqw 2.4cqw rgba(120,40,0,.4)`, WebkitMask: 'none' }}>
      <b className="absolute inset-[9%] rounded-full" style={{ background: 'repeating-conic-gradient(from 0deg,rgba(255,255,255,.55) 0 3deg,transparent 3deg 30deg)' }} />
    </i>
  </div>
)
const V3 = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(85% 90% at 68% 18%,#ffe08a 0%,#ff9a1f 48%,#c2410c 100%)' }}>
    <div className="vis absolute inset-x-0 top-0 h-[56%]" style={{ WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' }}>
    <i className="absolute left-1/2 top-[56%] -ml-[24cqw] -mt-[24cqw] rounded-full border border-white/40" style={{ width: '48cqw', height: '48cqw', ...A('pulse', 0, 3.2) }} />
    <Par d={9}>
      <div className="absolute left-1/2 top-[52%]" style={{ width: '22cqw', height: '40cqw', marginLeft: '-11cqw', marginTop: '-21cqw', ...cv({ ['--r' as string]: '-6deg' }), animation: 'bob 4s ease-in-out infinite' }}>
        <div className="absolute inset-x-[7%] top-0 h-[7%] rounded-t-[40%]" style={{ background: 'linear-gradient(90deg,#9a9a9a,#f4f4f4 40%,#8c8c8c)' }} />
        <div className="absolute inset-x-0 top-[5%] bottom-0 overflow-hidden rounded-[14%/6%]" style={{ background: 'linear-gradient(90deg,#c9c9c9 0%,#fff 28%,#f3f3f3 52%,#b5b5b5 100%)', boxShadow: '0 3cqw 4cqw -1cqw rgba(110,30,0,.55)' }}>
          <div className="absolute inset-x-0 top-[26%] h-[46%]" style={{ background: 'linear-gradient(120deg,#ff7a00,#ffb400 60%,#ff7a00)' }}>
            <i className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ width: '60%', aspectRatio: '1', background: 'radial-gradient(circle,#fff6d6 0 14%,#ffd24a 15% 100%)', boxShadow: 'inset 0 0 0 .6cqw #ff8a00' }}><b className="absolute inset-[10%] rounded-full" style={{ background: 'repeating-conic-gradient(from 0deg,rgba(255,255,255,.6) 0 3deg,transparent 3deg 30deg)' }} /></i>
          </div>
          <i className="absolute inset-y-0 left-[16%] w-[10%]" style={{ background: 'linear-gradient(90deg,rgba(255,255,255,.75),transparent)' }} />
        </div>
      </div>
    </Par>
    <Par d={22}>
      <Slice size="14cqw" rad="23cqw" dur={9} delay={0} tone="#ff9a1f" />
      <Slice size="9cqw" rad="30cqw" dur={13} delay={-4} tone="#ffc02e" />
      <Slice size="11cqw" rad="17cqw" dur={7} delay={-2} tone="#ff7a1f" />
    </Par>
    {[18, 76, 88, 30].map((l, i) => <i key={i} className="absolute rounded-full bg-white/80" style={{ left: `${l}%`, bottom: '22%', width: `${1.4 + (i % 2)}cqw`, height: `${1.4 + (i % 2)}cqw`, ...A('drop', i * 0.7, 3.4) }} />)}
    <span className="absolute left-[4%] top-[12%] rounded-md bg-black/45 px-[1.8cqw] py-[.6cqw] font-semibold text-white" style={fs}>0:15</span>
    <span className="absolute right-[4%] top-[12%] flex items-center gap-[1cqw] rounded-md bg-black/45 px-[1.8cqw] py-[.6cqw] font-semibold text-white" style={fs}><i className="block rounded-full bg-red-500" style={{ width: '1.6cqw', height: '1.6cqw', ...A('dots', 0, 1.2) }} />REC</span>
    <div className="absolute inset-x-[4%] bottom-[7%] h-[2.2cqw] overflow-hidden rounded-full bg-black/30">
      <i className="absolute inset-y-0 left-0 block w-full origin-left rounded-full bg-white" style={A('growx', 0, 5.5)} />
    </div>
    </div>
  </div>
)

/* ───── 04 · Web design — fanned 3D website layers that expand and settle ───── */
const SITE_BG = ['#e9f1ff', '#fff0e0', '#e7fff0', '#f1e8ff', '#ffffff']
const Screen = ({ i }: { i: number }) => (
  <div className="absolute inset-0 overflow-hidden rounded-[1.4cqw]" style={{ ['--i' as string]: i, background: SITE_BG[i], border: '1px solid rgba(255,255,255,.7)', boxShadow: '0 1.2cqw 3cqw rgba(0,10,40,.45)', animation: 'explode 6.5s ease-in-out infinite', transform: `translateZ(${i * 1.2}cqw)` }}>
    <div className="h-[13%]" style={{ background: i % 2 ? '#1a2b55' : '#0f2a6b' }}><i className="ml-[4%] mt-[2.2%] block h-[44%] w-[16%] rounded-full bg-white/70" /></div>
    <div className="mx-[5%] mt-[5%] h-[34%] rounded-[1cqw]" style={{ background: ['linear-gradient(120deg,#35b0ff,#6a5cff)', 'linear-gradient(120deg,#ff9a3d,#ff4d8d)', 'linear-gradient(120deg,#2fe0a0,#35b0ff)', 'linear-gradient(120deg,#b45cff,#ff5ce0)', 'linear-gradient(120deg,#1561d6,#35b0ff)'][i] }} />
    <div className="mx-[5%] mt-[5%] grid grid-cols-3 gap-[3%]">{[0, 1, 2].map((k) => <i key={k} className="block h-[7cqw] rounded-[.8cqw] bg-black/10" />)}</div>
  </div>
)
const V4 = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(70% 80% at 70% 20%,#1d63c9 0%,#0b2a63 50%,#050f26 100%)' }}>
    <div className="vis absolute inset-x-0 top-0 h-[56%]" style={{ WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' }}>
    <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(rgba(170,215,255,.6) 1px,transparent 1px)', backgroundSize: '15px 15px' }} />
    <Par d={7}>
      <div className="absolute inset-0" style={{ perspective: '110cqw' }}>
        <div className="absolute left-1/2 top-[64%]" style={{ width: '52cqw', height: '32cqw', marginLeft: '-26cqw', marginTop: '-16cqw', transformStyle: 'preserve-3d', transform: 'rotateX(58deg) rotateZ(-36deg)' }}>
          {[0, 1, 2, 3, 4].map((i) => <Screen key={i} i={i} />)}
        </div>
      </div>
    </Par>
    <svg width="18" height="18" viewBox="0 0 24 24" className="absolute left-[34%] top-[42%]" style={{ animation: 'cursor 6.5s ease-in-out infinite' }}><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#111" strokeWidth="1.5" /></svg>
    <Par d={22}><span className={pill} style={{ ...fs, right: '6%', top: '20%', background: '#35b0ff', color: '#031225', ...A('floaty', 0, 3.4) }}>{'</>'} Live</span></Par>
    </div>
  </div>
)

/* ───── 05 · E-commerce — spinning parcel, product cards, cart count, order toast ───── */
const face = (t: string, c: string): CSSProperties => ({ position: 'absolute', inset: 0, background: c, transform: t, border: '1px solid rgba(255,255,255,.6)' })
const V5 = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(75% 85% at 22% 18%,#12a074 0%,#075c47 48%,#03231b 100%)' }}>
    <div className="vis absolute inset-x-0 top-0 h-[56%]" style={{ WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' }}>
    <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(rgba(170,255,225,.55) 1px,transparent 1px)', backgroundSize: '14px 14px' }} />
    <Par d={10}>
      <div className="absolute left-[9%] top-[14%]" style={{ width: '26cqw', height: '26cqw', perspective: '90cqw' }}>
        <div style={{ position: 'absolute', left: '50%', top: '50%', width: '14cqw', height: '14cqw', marginLeft: '-7cqw', marginTop: '-7cqw', transformStyle: 'preserve-3d', animation: 'cubespin 9s linear infinite', transform: 'rotateX(-22deg)' } as CSSProperties}>
          {([
            ['translateZ(7cqw)', '#effff8'], ['rotateY(180deg) translateZ(7cqw)', '#c9efdf'], ['rotateY(90deg) translateZ(7cqw)', '#dcf7ec'],
            ['rotateY(-90deg) translateZ(7cqw)', '#b9e6d3'], ['rotateX(90deg) translateZ(7cqw)', '#ffffff'], ['rotateX(-90deg) translateZ(7cqw)', '#9fd7c0'],
          ] as [string, string][]).map(([t, c], k) => (
            <div key={k} style={face(t, c)}><i className="absolute inset-y-0 left-[38%] block w-[24%]" style={{ background: '#2fe0a0', opacity: 0.9 }} /></div>
          ))}
        </div>
      </div>
    </Par>
    <Par d={18}>
      <div className="absolute right-[8%] top-[27%] grid place-items-center rounded-full" style={{ width: '13cqw', height: '13cqw', background: '#2fe0a0', boxShadow: '0 0 5cqw #2fe0a0', ...A('bounce', 0, 2.6) }}>
        <svg width="56%" height="56%" viewBox="0 0 24 24" fill="none" stroke="#04281e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h3l2 12h10l2-8H7" /><circle cx="10" cy="20" r="1.4" /><circle cx="17" cy="20" r="1.4" /></svg>
        <span className="absolute -right-[1.5cqw] -top-[1.5cqw] grid place-items-center overflow-hidden rounded-full bg-white font-bold text-[#04281e]" style={{ width: '6cqw', height: '6cqw', fontSize: 'clamp(7px,2.8cqw,11px)' }}>
          <span className="block" style={{ height: '1.2em', lineHeight: '1.2em', overflow: 'hidden' }}><span className="block" style={{ animation: 'cnt 6s steps(1) infinite' }}><b className="block">1</b><b className="block">2</b><b className="block">3</b><b className="block">4</b></span></span>
        </span>
      </div>
    </Par>
    <Par d={14}>
      <div className="absolute inset-x-[6%] bottom-[8%] grid grid-cols-3 gap-[3cqw]">
        {['#2fe0a0', '#ffe27a', '#7ad7ff'].map((c, i) => (
          <div key={c} className="rounded-[2cqw] border border-white/30 bg-white/10 p-[1.8cqw] backdrop-blur-[1px]" style={{ ...A('floaty', i * 0.5, 4), boxShadow: '0 2cqw 3cqw -1cqw rgba(0,0,0,.45)' }}>
            <div className="rounded-[1.4cqw]" style={{ height: '13cqw', background: `linear-gradient(135deg,${c},rgba(255,255,255,.3))` }} />
            <i className="mt-[1.6cqw] block h-[1.4cqw] w-4/5 rounded bg-white/70" /><i className="mt-[1cqw] block h-[1.4cqw] w-1/2 rounded bg-white/35" />
          </div>
        ))}
      </div>
    </Par>
    <span className={pill} style={{ ...fs, left: '38%', top: '34%', background: '#fff', color: '#04281e', ...A('toast', 0, 6) }}>✓ Order placed</span>
    </div>
  </div>
)

/* ───── 06 · AI & automation — AI core, signal lines to apps, chat that answers itself ───── */
const NODES: [string, number, number, string][] = [['messenger', 14, 32, '#3b1a8a'], ['whatsapp', 86, 32, '#0b6a2a'], ['gmail', 14, 78, '#8a1a1a'], ['telegram', 86, 78, '#0b4a8a']]
const V6 = () => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: 'radial-gradient(70% 85% at 50% 60%,#8a1fa6 0%,#3a0b52 50%,#12041f 100%)' }}>
    <div className="vis absolute inset-x-0 top-0 h-[56%]" style={{ WebkitMaskImage: 'linear-gradient(#000 78%,transparent)', maskImage: 'linear-gradient(#000 78%,transparent)' }}>
    <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'radial-gradient(rgba(255,190,255,.55) 1px,transparent 1px)', backgroundSize: '14px 14px' }} />
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      {NODES.map(([n, x, y], i) => (
        <g key={n}>
          <line x1="50" y1="60" x2={x} y2={y} stroke="rgba(255,255,255,.22)" strokeWidth=".6" vectorEffect="non-scaling-stroke" strokeDasharray="3 3" />
          <line x1="50" y1="60" x2={x} y2={y} stroke="#ffd1fa" strokeWidth="1.6" strokeLinecap="round" pathLength={100} strokeDasharray="7 93" vectorEffect="non-scaling-stroke" style={A('flow', i * 0.5, 2.4, 'linear infinite')} />
        </g>
      ))}
    </svg>
    {[0, 1].map((i) => <i key={i} className="absolute left-1/2 top-[60%] rounded-full border border-fuchsia-200/70" style={{ width: '22cqw', height: '22cqw', marginLeft: '-11cqw', marginTop: '-11cqw', ...A('pulse', i * 1.2, 2.6) }} />)}
    <Par d={8}>
      <div className="absolute left-1/2 top-[60%] -ml-[10cqw] -mt-[10cqw] grid place-items-center rounded-full" style={{ width: '20cqw', height: '20cqw', background: 'radial-gradient(circle at 32% 28%,#ffe3fb 0%,#ff5ce0 34%,#8a1fa6 72%,#3a0b52 100%)', boxShadow: '0 0 7cqw #ff5ce0, inset -1.6cqw -2cqw 3cqw rgba(60,0,70,.55)' }}>
        <i className="absolute -inset-[2.4cqw] rounded-full border-2 border-dashed border-white/55" style={A('spin', 0, 9, 'linear infinite')} />
        <span className="tight text-white" style={{ fontSize: '7.4cqw' }}>AI</span>
      </div>
    </Par>
    {NODES.map(([n, x, y, e], i) => <Par key={n} d={14 + i * 3}><Tile n={n} size="12cqw" edge={e} pad={n === 'gmail' ? 5 : 0} bg={n === 'gmail' ? '#fff' : undefined} style={{ left: `calc(${x}% - 6cqw)`, top: `calc(${y}% - 6cqw)`, ...A('floaty', i * 0.5, 4.2) }} /></Par>)}
    <div className="absolute inset-x-0 top-[7%] flex flex-col items-center gap-[1.2cqw]" style={fs}>
      <span className="rounded-2xl rounded-bl-sm bg-white/90 px-[2.6cqw] py-[1.2cqw] font-medium text-[#3a0b52]" style={A('msg', 0, 7)}>Need ad packages?</span>
      <span className="rounded-2xl rounded-br-sm px-[2.6cqw] py-[1.2cqw] font-semibold text-[#2b0436]" style={{ background: '#ff9bec', ...A('msg', 1.6, 7) }}>Yes — details sent ✓</span>
    </div>
    </div>
  </div>
)

export const VISUALS: Record<string, () => ReactNode> = { 'digital-marketing': V1, 'graphic-design': V2, 'video-production': V3, 'web-development': V4, 'ecommerce-growth': V5, 'ai-automation': V6 }
