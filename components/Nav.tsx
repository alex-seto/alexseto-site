'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const SECTIONS = [
  { id: 'overview', num: '01', label: 'OVERVIEW' },
  { id: 'status',   num: '02', label: 'STATUS'   },
  { id: 'resume',   num: '03', label: 'RESUME'   },
  { id: 'blog',     num: '04', label: 'BLOG'     },
]

export default function Nav() {
  const [active, setActive] = useState('overview')
  const [time, setTime]     = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  // Live clock
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour12: false,
          timeZone: 'America/New_York',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  // Active-section tracker
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { threshold: 0.35 }
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      {/* ── Desktop sidebar ──────────────────────────── */}
      <nav className="hidden lg:flex fixed left-0 top-0 h-full w-52 flex-col justify-between p-8 z-30 border-r border-ink-border bg-ink/70 backdrop-blur-sm">
        {/* Identity */}
        <div>
          <div className="mb-8">
            <p className="text-phosphor text-xs tracking-[0.3em] glow mb-1">SETO.SYS</p>
            <div className="h-px bg-ink-border" />
          </div>

          {/* Links */}
          <ul className="space-y-0.5">
            {SECTIONS.map(s => (
              <li key={s.id}>
                <button
                  onClick={() => scrollTo(s.id)}
                  className={`w-full text-left flex items-center gap-3 px-2 py-2 rounded-sm
                    text-[11px] tracking-[0.2em] transition-colors duration-150
                    ${active === s.id ? 'text-phosphor' : 'text-ash-muted hover:text-ash-dim'}`}
                >
                  <span className="text-[10px] opacity-60">{s.num}</span>
                  <span>{s.label}</span>
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-dot"
                      className="ml-auto w-1 h-1 rounded-full bg-phosphor"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Status footer */}
        <div className="space-y-2.5">
          <div className="h-px bg-ink-border" />
          <div className="flex items-center gap-2 text-[11px] text-ash-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-phosphor animate-pulse-slow" />
            <span>SYS:ONLINE</span>
          </div>
          <p className="text-[11px] text-ash-muted font-mono tabular-nums">{time} EST</p>
        </div>
      </nav>

      {/* ── Mobile top bar ────────────────────────────── */}
      <nav className="lg:hidden sticky top-0 z-30 bg-ink/90 backdrop-blur border-b border-ink-border">
        <div className="flex items-center justify-between px-5 py-3.5">
          <span className="text-phosphor text-[11px] tracking-[0.3em] glow">SETO.SYS</span>

          <button
            onClick={() => setMobileOpen(o => !o)}
            className="text-ash-muted text-[11px] tracking-widest"
          >
            {mobileOpen ? '[ CLOSE ]' : '[ MENU ]'}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border-t border-ink-border px-5 py-3 flex gap-6"
          >
            {SECTIONS.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`text-[11px] tracking-widest transition-colors
                  ${active === s.id ? 'text-phosphor' : 'text-ash-muted'}`}
              >
                {s.num}
              </button>
            ))}
          </motion.div>
        )}
      </nav>
    </>
  )
}
