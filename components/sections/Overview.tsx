'use client'

import { motion } from 'framer-motion'

const SKILLS = [
  { name: 'Python',        level: 90, tag: 'EXPERT'       },
  { name: 'Game Dev',      level: 75, tag: 'ADVANCED'     },
  { name: 'Algo Trading',  level: 65, tag: 'INTERMEDIATE' },
  { name: 'TypeScript',    level: 68, tag: 'ADVANCED'     },
]

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] },
})

export default function Overview() {
  return (
    <section id="overview" className="min-h-screen px-8 lg:px-16 py-24 border-b border-ink-border">

      {/* Section label */}
      <motion.div {...rise(0)} className="mb-14">
        <div className="flex items-center gap-4 text-ash-muted text-[10px] tracking-[0.3em] mb-3">
          <span>01 / 04</span>
          <div className="flex-1 h-px bg-ink-border" />
        </div>
        <h2 className="text-5xl lg:text-[5.5rem] font-mono font-bold text-ash tracking-tighter leading-none">
          OVERVIEW
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-14 max-w-4xl">

        {/* Identity block */}
        <motion.div {...rise(0.08)}>
          <div className="mb-10">
            <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">DESIGNATION</p>
            <div className="h-px bg-ink-border mb-4" />
            <p className="text-xl text-ash font-mono">Software Engineer</p>
            <p className="text-xl text-ash font-mono">&amp; Builder</p>
            <p className="text-ash-dim text-sm mt-2">Brooklyn, NY — Currently Active</p>
          </div>

          <div>
            <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">BIO</p>
            <div className="h-px bg-ink-border mb-4" />
            <p className="text-ash-dim text-sm leading-relaxed">
              I build systems that think — from game engines to trading algorithms.
              Focused on the intersection of complex mechanics and clean architecture.
              Currently deep in game development and quantitative finance.
            </p>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div {...rise(0.16)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">CAPABILITIES</p>
          <div className="h-px bg-ink-border mb-6" />

          <div className="space-y-6">
            {SKILLS.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.09, duration: 0.45 }}
              >
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-sm text-ash">{s.name}</span>
                  <span className="text-[10px] text-phosphor tracking-[0.2em]">{s.tag}</span>
                </div>
                {/* Progress track */}
                <div className="h-px bg-ink-elevated relative overflow-visible">
                  <motion.div
                    className="absolute top-0 left-0 h-full bg-phosphor"
                    style={{ boxShadow: '0 0 6px rgba(0,255,65,0.4)' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.09, duration: 0.9, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Featured project card */}
      <motion.div {...rise(0.28)} className="mt-16 max-w-xl">
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">ACTIVE PROJECT</p>
        <div className="h-px bg-ink-border mb-6" />

        <div className="border border-ink-border p-6 group hover:border-phosphor/35 transition-colors duration-300 cursor-pointer">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[10px] text-phosphor tracking-[0.25em] mb-2">GAME DEVELOPMENT</p>
              <h3 className="text-2xl font-mono font-bold text-ash group-hover:text-phosphor transition-colors duration-200">
                BEAST BRAWL
              </h3>
            </div>
            <span className="text-[10px] border border-phosphor/40 text-phosphor px-2 py-1 tracking-widest shrink-0">
              IN PROGRESS
            </span>
          </div>

          <p className="text-ash-dim text-sm leading-relaxed mb-5">
            Real-time multiplayer creature combat game. Turn-based strategy mechanics
            layered over live multiplayer infrastructure. Python backend, custom game engine.
          </p>

          <div className="flex flex-wrap gap-3 mb-5">
            {['Python', 'Game Engine', 'Multiplayer', 'Backend'].map(tag => (
              <span key={tag} className="text-[10px] text-ash-muted tracking-widest">{tag}</span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-phosphor text-xs group-hover:gap-3 transition-all duration-200">
            <span>VIEW PROJECT</span>
            <span>→</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
