'use client'

import { motion } from 'framer-motion'

const POSTS = [
  {
    date: '2026.03.15',
    title: 'ON GAME LOOPS AS ECONOMIC SYSTEMS',
    category: 'GAME DESIGN',
    excerpt:
      'The mechanics of resource allocation in Beast Brawl mirror real market dynamics more than I intended. Exploring why.',
    status: 'PUBLISHED',
  },
  {
    date: '2026.02.28',
    title: 'NOTES ON POSITION SIZING',
    category: 'ECONOMICS',
    excerpt:
      'Kelly criterion revisited. Why the math is right but most implementations quietly destroy edge.',
    status: 'PUBLISHED',
  },
  {
    date: '2026.02.10',
    title: 'BEAST BRAWL: ARCHITECTURE NOTES',
    category: 'SYSTEMS',
    excerpt:
      'How I structured the game server to reconcile real-time combat with deterministic turn-based state.',
    status: 'PUBLISHED',
  },
  {
    date: '2026.04 ——',
    title: 'TOKYO TRIP NOTES',
    category: 'PERSONAL',
    excerpt: "Pre-departure reconnaissance. What I'm paying attention to before I land.",
    status: 'FORTHCOMING',
  },
]

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] },
})

export default function Blog() {
  return (
    <section id="blog" className="min-h-screen px-8 lg:px-16 py-24">

      {/* Section label */}
      <motion.div {...rise(0)} className="mb-14">
        <div className="flex items-center gap-4 text-ash-muted text-[10px] tracking-[0.3em] mb-3">
          <span>04 / 04</span>
          <div className="flex-1 h-px bg-ink-border" />
        </div>
        <h2 className="text-5xl lg:text-[5.5rem] font-mono font-bold text-ash tracking-tighter leading-none">
          BLOG
        </h2>
        <p className="mt-3 text-[10px] text-ash-muted tracking-[0.25em]">
          TRANSMISSIONS // SYSTEMS THINKING · ECONOMICS · GAME DESIGN
        </p>
      </motion.div>

      {/* Posts */}
      <div className="max-w-3xl">
        <div>
          {POSTS.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className={`py-8 border-b border-ink-border group
                          hover:bg-ink-surface/25 px-4 -mx-4 transition-colors duration-250
                          ${post.status === 'FORTHCOMING' ? 'opacity-35' : 'cursor-pointer'}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] text-ash-muted font-mono">{post.date}</span>
                <span className="text-[10px] text-phosphor/55 tracking-[0.2em]">{post.category}</span>
                {post.status === 'FORTHCOMING' && (
                  <span className="text-[9px] border border-ash-muted/20 text-ash-muted px-1.5 tracking-widest">
                    FORTHCOMING
                  </span>
                )}
              </div>

              <h3 className="font-mono font-bold text-ash text-base sm:text-lg
                             group-hover:text-phosphor transition-colors duration-200 mb-2">
                {post.title}
              </h3>

              <p className="text-sm text-ash-dim leading-relaxed">{post.excerpt}</p>

              {post.status === 'PUBLISHED' && (
                <div className="mt-4 flex items-center gap-2 text-phosphor text-xs
                                group-hover:gap-3 transition-all duration-200">
                  <span>READ</span>
                  <span>→</span>
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Transmission note */}
        <motion.p {...rise(0.5)} className="mt-10 text-[11px] text-ash-muted font-mono">
          {'> MORE ENTRIES FORTHCOMING — TRANSMISSION ONGOING'}
        </motion.p>

        {/* EOF */}
        <motion.div {...rise(0.65)} className="mt-24 pb-10">
          <div className="h-px bg-ink-border mb-6" />
          <p className="text-center text-[10px] text-ash-muted/35 tracking-[0.3em]">
            SETO.SYS // END OF FILE // #2847-ALPHA
          </p>
        </motion.div>
      </div>
    </section>
  )
}
