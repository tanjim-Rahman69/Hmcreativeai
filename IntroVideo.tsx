import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { VIDEO_ID } from './data/site'

/* YouTube IFrame API, loaded once and only when the visitor first clicks play */
let apiP: Promise<any> | null = null
const loadYT = (): Promise<any> => {
  const w = window as any
  if (w.YT?.Player) return Promise.resolve(w.YT)
  if (!apiP) apiP = new Promise((res, rej) => {
    const prev = w.onYouTubeIframeAPIReady
    w.onYouTubeIframeAPIReady = () => { prev?.(); res(w.YT) }
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { apiP = null; rej(new Error('yt')) }; document.head.appendChild(s)
  })
  return apiP
}

type Origin = { x: number; y: number }

function Popup({ origin, onClose }: { origin: Origin; onClose: () => void }) {
  const host = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let player: any, dead = false
    const t = setTimeout(() => setFailed(true), 9000)
    loadYT().then((YT) => {
      if (dead || !host.current) return
      const el = document.createElement('div'); host.current.appendChild(el)
      player = new YT.Player(el, {
        videoId: VIDEO_ID, host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
        playerVars: { autoplay: 1, controls: 0, modestbranding: 1, rel: 0, iv_load_policy: 3, disablekb: 1, fs: 0, playsinline: 1, origin: location.origin },
        events: {
          onReady: (e: any) => e.target.playVideo(),
          onError: () => setFailed(true),
          onStateChange: (e: any) => { if (e.data === 1) { setPlaying(true); setFailed(false); clearTimeout(t) }; if (e.data === 0) onClose() },
        },
      })
    }).catch(() => setFailed(true))
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => { dead = true; clearTimeout(t); window.removeEventListener('keydown', key); try { player?.destroy() } catch { /* already gone */ } }
  }, [onClose])

  const cx = innerWidth / 2, cy = innerHeight / 2
  const from = { scale: 0.08, x: origin.x - cx, y: origin.y - cy, opacity: 0, rotate: -6 }

  return (
    <motion.div data-lenis-prevent className="fixed inset-0 z-[100] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={onClose} />
      {/* shockwave ring */}
      <motion.span className="pointer-events-none absolute rounded-full border-2" style={{ borderColor: "rgba(255,255,255,.7)", left: origin.x - 40, top: origin.y - 40, width: 80, height: 80 }}
        initial={{ scale: 0.4, opacity: 0.9 }} animate={{ scale: 26, opacity: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }} />
      <motion.div className="relative aspect-video w-[min(94vw,calc(86vh*16/9),1040px)] overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/20"
        initial={from} animate={{ scale: 1, x: 0, y: 0, opacity: 1, rotate: 0, transition: { type: 'spring', stiffness: 230, damping: 15, mass: 0.9 } }}
        exit={{ ...from, transition: { duration: 0.32, ease: [0.5, 0, 0.75, 0] } }}>
        {/* iframe stays hidden until playback really starts, so YouTube's title / logo flash is never seen; the shield blocks hover so they do not appear while playing */}
        <div ref={host} className="absolute inset-0 [&_iframe]:h-full [&_iframe]:w-full" style={{ opacity: playing ? 1 : 0, transition: 'opacity .5s' }} />
        <div className="absolute inset-0" />
        {!playing && failed && (
          <div className="absolute inset-0 grid place-items-center gap-3 p-6 text-center" style={{ color: '#fff' }}>
            <div><p className="mb-4 text-sm opacity-80">Video couldn’t load here.</p>
              <a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noreferrer" className="btn-cta inline-block rounded-full px-6 py-3 text-sm font-bold">Watch on YouTube ↗</a></div>
          </div>
        )}
        {!playing && !failed && <div className="absolute inset-0 grid place-items-center"><i className="h-9 w-9 animate-spin rounded-full border-[3px]" style={{ borderColor: "rgba(255,255,255,.25)", borderTopColor: "#fff" }} /></div>}
        <button onClick={onClose} aria-label="Close video" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-lg backdrop-blur transition hover:scale-110 hover:bg-black/80" style={{ color: "#fff" }}>✕</button>
      </motion.div>
    </motion.div>
  )
}

/* hero: only a play button; the video opens in a popup and closes itself when it ends */
export default function IntroVideo() {
  const [open, setOpen] = useState<Origin | null>(null)
  const close = useRef(() => setOpen(null)).current
  if (!VIDEO_ID) return null
  return (
    <>
      <button aria-label="Play intro video" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOpen({ x: r.left + r.width / 2, y: r.top + r.height / 2 }) }}
        className="group relative mx-auto grid h-16 w-16 cursor-pointer place-items-center md:h-[72px] md:w-[72px]">
        <span className="btn-cta absolute inset-0 rounded-full opacity-60 [animation:ping_2.2s_cubic-bezier(0,0,.2,1)_infinite]" />
        <span className="btn-cta relative grid h-full w-full place-items-center rounded-full transition group-hover:scale-110 group-active:scale-95">
          <i className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent" style={{ borderLeftColor: 'currentColor' }} />
        </span>
      </button>
      {createPortal(<AnimatePresence>{open && <Popup origin={open} onClose={close} />}</AnimatePresence>, document.body)}
    </>
  )
}
