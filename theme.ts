import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'
/* read by the 3D scene every frame; dark is the default look, light is html[data-theme="light"] */
export const TH = { light: typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' }
const subs = new Set<() => void>()
const get = (): Theme => (TH.light ? 'light' : 'dark')

export function setTheme(t: Theme) {
  const r = document.documentElement
  r.classList.add('tf'); window.setTimeout(() => r.classList.remove('tf'), 700)
  TH.light = t === 'light'
  if (TH.light) r.dataset.theme = 'light'; else delete r.dataset.theme
  try { localStorage.setItem('hm-theme', t) } catch { /* private mode */ }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', TH.light ? '#dff0ff' : '#1d0309')
  subs.forEach((f) => f())
}
export const useTheme = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, get, () => 'light' as Theme)
