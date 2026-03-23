'use client'

import { motion } from 'framer-motion'

const STACK = [
  { category: 'LANGUAGES',  items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { category: 'FRAMEWORKS', items: ['Next.js', 'React', 'FastAPI', 'SQLAlchemy'] },
  { category: 'TOOLS',      items: ['Git', 'Docker', 'PostgreSQL', 'Redis'] },
  { category: 'DOMAINS',    items: ['Game Development', 'Quant Finance', 'Systems Design'] },
]

const PROJECTS = [
  {
    name: 'BEAST BRAWL',
    period: '2024 — present',
    desc: 'Real-time multiplayer creature combat with turn-based strategy. Python backend, custom game logic engine.',
    tags: ['Python', 'Game Engine', 'Multiplayer'],
    status: 'ACTIVE',
  },
  {
    name: 'ALGO TRADING SYSTEM',
    period: '2023 — present',
    desc: 'Systematic trading strategy framework with backtesting infrastructure and live brokerage execution.',
    tags: ['Python', 'Finance', 'Data Analysis', 'APIs'],
    status: 'ACTIVE',
  },
  {
    name: 'PORTFOLIO SITE',
    period: '2026',
    desc: 'This site. Sci-fi minimal design built with Next.js, Tailwind CSS, and Framer Motion.',
    tags: ['Next.js', 'TypeScript', 'Framer Motion'],
    status: 'COMPLETE',
  },
]

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] },
})

export default function Resume() {
  return (
    <section id="resume" className="min-h-screen px-8 lg:px-16 py-24 border-b border-ink-border">

      {/* Section label */}
      <motion.div {...rise(0)} className="mb-14">
        <div className="flex items-center gap-4 text-ash-muted text-[10px] tracking-[0.3em] mb-3">
          <span>03 / 04</span>
          <div className="flex-1 h-px bg-ink-border" />
        </div>
        <h2 className="text-5xl lg:text-[5.5rem] font-mono font-bold text-ash tracking-tighter leading-none">
          RESUME
        </h2>
      </motion.div>

      <div className="max-w-4xl space-y-16">

        {/* Tech stack grid */}
        <motion.div {...rise(0.08)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">TECHNICAL STACK</p>
          <div className="h-px bg-ink-border mb-5" />

          <div className="border border-ink-border">
            {STACK.map((row, i) => (
              <div
                key={row.category}
                className={`flex gap-5 p-4 ${i < STACK.length - 1 ? 'border-b border-ink-border' : ''}`}
              >
                <span className="text-[10px] text-ash-muted tracking-[0.2em] w-28 shrink-0 pt-0.5">
                  {row.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {row.items.map(item => (
                    <span
                      key={item}
                      className="text-xs text-ash border border-ink-border px-2 py-0.5
                                 hover:border-phosphor/30 hover:text-phosphor transition-colors duration-150"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div {...rise(0.16)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">PROJECTS</p>
          <div className="h-px bg-ink-border mb-1" />

          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
              className="py-6 border-b border-ink-border/50 group
                         hover:bg-ink-surface/40 px-4 -mx-4 transition-colors duration-250 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2 gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="font-mono font-bold text-ash group-hover:text-phosphor transition-colors duration-200">
                    {p.name}
                  </h3>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 border tracking-[0.15em] ${
                      p.status === 'ACTIVE'
                        ? 'border-phosphor/30 text-phosphor'
                        : 'border-ash-muted/25 text-ash-muted'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <span className="text-[11px] text-ash-muted font-mono shrink-0">{p.period}</span>
              </div>

              <p className="text-sm text-ash-dim leading-relaxed mb-3 max-w-xl">{p.desc}</p>

              <div className="flex flex-wrap gap-3">
                {p.tags.map(t => (
                  <span key={t} className="text-[10px] text-ash-muted tracking-widest">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Download */}
        <motion.div {...rise(0.28)}>
          <button className="group border border-ash-muted/30 text-ash-muted font-mono text-xs
                             px-6 py-3 tracking-[0.2em] uppercase
                             hover:border-phosphor hover:text-phosphor
                             transition-all duration-200 focus:outline-none">
            [ DOWNLOAD RESUME ]
            <span className="ml-2 opacity-0 group-hover:opacity-100 group-hover:ml-3 transition-all duration-200">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
