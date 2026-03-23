'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const OPS = [
  {
    id: '001',
    label: 'Developing Beast Brawl game mechanics',
    priority: 'HIGH',
    status: 'ACTIVE',
  },
  {
    id: '002',
    label: 'Algorithmic trading system optimization',
    priority: 'MEDIUM',
    status: 'ACTIVE',
  },
  {
    id: '003',
    label: 'Tokyo reconnaissance — 2026 trip planning',
    priority: 'LOW',
    status: 'QUEUED',
  },
]

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] },
})

export default function Status() {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          timeZone: 'America/New_York',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      )
      setDate(now.toISOString().split('T')[0])
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="status" className="min-h-screen px-8 lg:px-16 py-24 border-b border-ink-border">

      {/* Section label */}
      <motion.div {...rise(0)} className="mb-14">
        <div className="flex items-center gap-4 text-ash-muted text-[10px] tracking-[0.3em] mb-3">
          <span>02 / 04</span>
          <div className="flex-1 h-px bg-ink-border" />
        </div>
        <h2 className="text-5xl lg:text-[5.5rem] font-mono font-bold text-ash tracking-tighter leading-none">
          STATUS
        </h2>
        <div className="flex items-center gap-2 mt-3">
          <motion.span
            className="w-2 h-2 rounded-full bg-phosphor"
            style={{ boxShadow: '0 0 6px rgba(0,255,65,0.7)' }}
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <span className="text-[11px] text-phosphor tracking-[0.25em]">LIVE FEED</span>
        </div>
      </motion.div>

      <div className="max-w-3xl space-y-14">

        {/* System tiles */}
        <motion.div {...rise(0.08)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">SYSTEM</p>
          <div className="h-px bg-ink-border mb-5" />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'LOCATION',   value: 'BROOKLYN, NY' },
              { label: 'LOCAL TIME', value: time || '—' },
              { label: 'DATE',       value: date || '—' },
              { label: 'UPTIME',     value: '∞' },
            ].map(item => (
              <div
                key={item.label}
                className="border border-ink-border p-3 hover:border-phosphor/20 transition-colors duration-200"
              >
                <p className="text-[9px] text-ash-muted tracking-[0.2em] mb-1.5">{item.label}</p>
                <p className="text-xs text-ash font-mono tabular-nums">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Operations */}
        <motion.div {...rise(0.16)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-2">CURRENT OPERATIONS</p>
          <div className="h-px bg-ink-border mb-1" />

          <div>
            {OPS.map((op, i) => (
              <motion.div
                key={op.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.45 }}
                className="flex items-center gap-4 py-4 border-b border-ink-border/60 group hover:border-phosphor/20 transition-colors"
              >
                <span className="text-phosphor text-xs shrink-0">►</span>
                <span className="text-sm text-ash flex-1">{op.label}</span>
                <span
                  className={`text-[9px] tracking-[0.2em] shrink-0 ${
                    op.priority === 'HIGH'   ? 'text-phosphor' :
                    op.priority === 'MEDIUM' ? 'text-amber-400/70' :
                                               'text-ash-muted'
                  }`}
                >
                  {op.priority}
                </span>
                <span
                  className={`text-[9px] tracking-[0.15em] border px-1.5 py-0.5 shrink-0 ${
                    op.status === 'ACTIVE'
                      ? 'border-phosphor/30 text-phosphor'
                      : 'border-ash-muted/25 text-ash-muted'
                  }`}
                >
                  {op.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timestamp */}
        <motion.p {...rise(0.28)} className="text-[10px] text-ash-muted font-mono">
          LAST_UPDATE: {date}T{time}Z
        </motion.p>
      </div>
    </section>
  )
}
