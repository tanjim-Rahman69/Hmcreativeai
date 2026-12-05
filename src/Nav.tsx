import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV } from './data/site'
import { goTo } from './shared'
import markUrl from './assets/logo-mark.png'
import { setTheme, useTheme } from './theme'

function Logo() {
  return (
    <span className="flex flex-col items-start gap-1 md:gap-1.5">
      <span aria-hidden className="block aspect-[291/183] h-[26px] md:h-[40px]" style={{ background: 'var(--logo)', WebkitMask: `url(${markUrl}) left center/contain no-repeat`, mask: `url(${markUrl}) left center/contain no-repeat` }} />
      <span className="font-extrabold uppercase leading-none tracking-[.2em] text-[9.5px] md:text-[12.5px]" style={{ fontFamily: 'Montserrat, sans-serif', color: 'var(--logo)' }}>Creative <span style={{ color: 'var(--logo-ai)' }}>AI</span></span>
    </span>
  )
}

function ThemeToggle() {
  const t = useTheme(), light = t === 'light'
  return (
    <button onClick={() => setTheme(light ? 'dark' : 'light')} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Dark mode' : 'Light mode'}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 transition hover:scale-110 hover:bg-white/20">
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg key={t} width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.4, opacity: 0 }} transition={{ duration: 0.3 }}>
          {light ? <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /> : <><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" /></>}
        </motion.svg>
      </AnimatePresence>
    </button>
  )
}

export default function Nav() {
  const [active, setActive] = useState(''), [open, setOpen] = useState(false), [solid, setSolid] = useState(false)
  useEffect(() => {
    const ids = ['work', 'services', 'vision', 'team', 'contact']; let raf = 0
    const tick = () => {
      raf = 0; setSolid(window.scrollY > 40)
      let cur = ''; for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.5) cur = id }
      setActive(cur === 'team' ? 'vision' : cur)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('scroll', on, { passive: true }); tick()
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  const go = (id: string) => { setOpen(false); setTimeout(() => goTo(id), open ? 250 : 0) }
  return (
    <>
      <motion.nav initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-10" style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="HM Creative AI – top"><Logo /></button>
        <div className={'absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border p-1.5 transition-colors duration-500 md:flex ' + (solid ? 'border-white/20 bg-[var(--nav-solid)]' : 'border-white/10 bg-white/[.06]')}>
          {NAV.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="relative rounded-full px-4 py-2 text-[13px] font-semibold text-white/85 transition-colors hover:text-white">
              {active === l.id && <motion.span layoutId="navpill" className="absolute inset-0 rounded-full bg-white/[.16]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className={'relative ' + (active === l.id ? 'text-white' : '')}>{l.label}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2.5 md:gap-3">
          <ThemeToggle />
          <button onClick={() => go('contact')} className="hidden rounded-full px-5 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover: sm:block btn-cta">Start a project</button>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 md:hidden">
            <span className="relative block h-3 w-4"><span className={'absolute left-0 h-[2px] w-4 bg-white transition-all ' + (open ? 'top-[5px] rotate-45' : 'top-0')} /><span className={'absolute left-0 top-[10px] h-[2px] w-4 bg-white transition-all ' + (open ? 'top-[5px] -rotate-45' : '')} /></span>
          </button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-[var(--overlay)] md:hidden">
            {[...NAV, { id: 'contact', label: 'Start a project' }].map((l, i) => (
              <motion.button key={l.label} onClick={() => go(l.id)} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="hv text-3xl">{l.label}</motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
