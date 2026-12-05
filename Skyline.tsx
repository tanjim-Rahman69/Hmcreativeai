import { memo } from 'react'

/* seeded layout so every tile is identical (seamless loop) */
const rnd = (s: number) => () => ((s = (s * 16807) % 2147483647) / 2147483647)
function tile(seed: number, minW: number, maxW: number, minH: number, maxH: number, gap: number, cls: string, W = 1600, H = 400) {
  const r = rnd(seed); const out: React.ReactNode[] = []; let x = 0, k = 0
  while (x < W) {
    const w = Math.min(minW + r() * (maxW - minW), W - x), h = minH + r() * (maxH - minH)
    out.push(<rect key={k++} className={cls} x={x} y={H - h} width={w} height={h} rx={2} />)
    if (r() > 0.55 && w > 70) out.push(<rect key={k++} className={cls} x={x + w * 0.3} y={H - h - 26} width={w * 0.4} height={26} rx={2} />)
    x += w + r() * gap
  }
  return out
}
const lamps = [140, 560, 980, 1380].map((x, i) => (
  <g key={i} transform={`translate(${x} 0)`}>
    <path className="sk-lamp" d="M0 400V292q0-14 14-14h20" /><circle className="sk-bulb" cx="40" cy="280" r="6" />
  </g>
))
const Layer = ({ sp, children }: { sp: string; children: React.ReactNode }) => (
  <div className="sky-l" style={{ ['--sp' as string]: sp }}>
    {[0, 1].map((n) => <svg key={n} viewBox="0 0 1600 400" preserveAspectRatio="none" aria-hidden>{children}</svg>)}
  </div>
)
export default memo(function Skyline() {
  return (
    <div className="sky" aria-hidden>
      <Layer sp="140s">{tile(11, 50, 110, 120, 280, 14, 'sk-far')}</Layer>
      <Layer sp="80s">{tile(29, 70, 140, 80, 210, 26, 'sk-mid')}</Layer>
      <Layer sp="38s">{lamps}</Layer>
    </div>
  )
})
