'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TerminalWindow from './TerminalWindow'
import TerminalInput from './TerminalInput'

// ── Resume data ──────────────────────────────────────────────────
const EXPERIENCE = [
  {
    company: 'Yahoo News', location: 'New York, NY',
    role: 'Machine Learning Engineer II', period: 'Nov 2024 — Present',
    bullets: [],
  },
  {
    company: 'DraftKings Inc.', location: 'Boston, MA',
    role: 'Senior Data Science Engineer', period: 'Aug 2022 — Nov 2024',
    bullets: [
      'Causal inference models (HTE, offline policy eval) for targeting & personalization',
      'ML infra across EKS/AWS Batch — acting tech lead of DS Marketing team',
    ],
  },
  {
    company: 'Quantum Analytica', location: 'Boston, MA',
    role: 'Data Scientist', period: 'Dec 2021 — Mar 2023',
    bullets: [
      'Data engineering pipelines via Databricks + AWS across diverse industry sources',
      'Unsupervised learning (clustering, dim. reduction) for stakeholder insight dashboards',
    ],
  },
  {
    company: 'Ahold Delhaize USA', location: 'Quincy, MA',
    role: 'ML Ops, Emerging Technologies Co-Op', period: 'Jan 2021 — Aug 2021',
    bullets: [
      'Automated deployment frameworks for real-time ML apps in AKS via Seldon',
      'Multi-modal grocery image classification/search with full CI/CD pipeline',
    ],
  },
  {
    company: 'Tufts University', location: 'Medford, MA',
    role: 'Research Assistant', period: 'Sep 2018 — Jun 2022',
    bullets: [
      'Urban Planning: Twitter bot detection around mixed-use developments (published)',
      'Mechanical Engineering: sustainable development analysis, presented AGU 2020',
      'Computer Science: biological pathway visualisation via KEGG database parsing',
    ],
  },
]

const SKILLS = [
  { label: 'lang',  items: 'Python · SQL · C++ · R · MATLAB' },
  { label: 'ml',    items: 'PyTorch · TensorFlow · HuggingFace · MLFlow · Scikit-learn' },
  { label: 'infra', items: 'Docker · Kubernetes · AWS · GCP · Azure · Databricks · Airflow' },
  { label: 'nlp',   items: 'gensim · spaCy · nltk · transformers' },
  { label: 'tools', items: 'FastAPI · PySpark · Pandas · Git · CI/CD · Seldon' },
]

const PUBS = [
  { title: 'Quantitative Assessment of Intl. Collaboration on UN Sustainable Development Goals', venue: 'AGU Fall Meeting 2020' },
  { title: 'The role of bots in U.S. Real estate development online communication', venue: 'Computers, Environment and Urban Systems — Vol. 99, 2023' },
  { title: 'Replay Evaluation for Contextual Multi-Armed Bandits in TF Agents', venue: 'DS Capstone — Peapod Digital Labs' },
]

// ── Window content components ────────────────────────────────────
function BlankTerminal({ name, ext }: { name: string; ext: string }) {
  return (
    <div className="p-6 space-y-4">
      <p className="text-xs">
        <span className="text-phosphor/50">~/seto</span>
        <span className="text-ash-muted"> $ cat </span>
        <span className="text-ash-dim">{name}{ext}</span>
      </p>
      <p className="text-xs text-ash-muted">// no content yet</p>
    </div>
  )
}

function OverviewContent() {
  return (
    <div className="p-6 space-y-8">
      <p className="text-xs">
        <span className="text-phosphor/50">~/seto</span>
        <span className="text-ash-muted"> $ cat </span>
        <span className="text-ash-dim">overview.log</span>
      </p>

      {/* Photo */}
      <div className="relative w-full h-64 mx-auto">
        <div className="absolute inset-0 border border-phosphor/20" />
        <div className="absolute -top-px -left-px w-4 h-4 border-t border-l border-phosphor/60" />
        <div className="absolute -top-px -right-px w-4 h-4 border-t border-r border-phosphor/60" />
        <div className="absolute -bottom-px -left-px w-4 h-4 border-b border-l border-phosphor/60" />
        <div className="absolute -bottom-px -right-px w-4 h-4 border-b border-r border-phosphor/60" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="subject"
          className="w-full h-full object-contain"
          style={{ filter: 'grayscale(1) contrast(1.1) brightness(0.85)' }}
        />
        <div className="absolute inset-0" style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)',
          pointerEvents: 'none',
        }} />
        <p className="absolute bottom-1.5 left-2 text-[8px] text-phosphor/50 tracking-widest">ID:2847</p>
      </div>

      {/* Header block */}
      <div className="space-y-1">
        <p className="text-[10px] text-ash-muted tracking-[0.3em]">// subject file — SETO, ALEXANDER D.</p>
        <div className="flex gap-6 text-[10px] mt-3">
          <span className="text-ash-muted w-24 shrink-0">classification</span>
          <span className="text-phosphor/60 tracking-widest">██████████</span>
        </div>
        <div className="flex gap-6 text-[10px]">
          <span className="text-ash-muted w-24 shrink-0">status</span>
          <span className="text-ash-dim">active</span>
        </div>
        <div className="flex gap-6 text-[10px]">
          <span className="text-ash-muted w-24 shrink-0">origin</span>
          <span className="text-ash-dim">Tufts University — School of Engineering</span>
        </div>
        <div className="flex gap-6 text-[10px]">
          <span className="text-ash-muted w-24 shrink-0">credential</span>
          <span className="text-ash-dim">B.S. Data Science, 2022</span>
        </div>
      </div>

      {/* Profile notes */}
      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-4">// analyst notes</p>
        <div className="space-y-3">
          <p className="text-ash-dim text-xs leading-relaxed flex gap-2">
            <span className="text-ash-muted shrink-0">›</span>
            <span>Subject demonstrates deep expertise in recommender systems — classification, ranking, and personalisation pipelines at scale. Consider a specialist asset.</span>
          </p>
          <p className="text-ash-dim text-xs leading-relaxed flex gap-2">
            <span className="text-ash-muted shrink-0">›</span>
            <span>Known compulsion toward best-practice MLOps solution architecture. Exhibits an unusually high tolerance for infra complexity. Treat as a feature, not a liability.</span>
          </p>
          <p className="text-ash-dim text-xs leading-relaxed flex gap-2">
            <span className="text-ash-muted shrink-0">›</span>
            <span>No known gaps in production ML deployment methodology. Threat level: <span className="text-phosphor/70">meticulous</span>.</span>
          </p>
          <p className="text-ash-dim text-xs leading-relaxed flex gap-2">
            <span className="text-ash-muted shrink-0">›</span>
            <span>Known vulnerability: sandwiches. Particularly roast beef subs and meatball grinders. Exploitable.</span>
          </p>
        </div>
      </div>

      {/* Risk assessment */}
      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-3">// risk assessment</p>
        <div className="space-y-1.5">
          {[
            { label: 'rec systems',  level: 9 },
            { label: 'mlops infra',  level: 9 },
            { label: 'ml research',  level: 7 },
            { label: 'data eng',     level: 8 },
          ].map(({ label, level }) => (
            <div key={label} className="flex items-center gap-4 text-[10px]">
              <span className="text-ash-muted w-20 shrink-0">{label}</span>
              <span className="text-phosphor/70">{'█'.repeat(level)}</span>
              <span className="text-ash-muted">{'░'.repeat(10 - level)}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

function ContactContent() {
  return (
    <div className="p-6 space-y-8">
      <p className="text-xs">
        <span className="text-phosphor/50">~/seto</span>
        <span className="text-ash-muted"> $ cat </span>
        <span className="text-ash-dim">contact.txt</span>
      </p>

      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// contact — SETO, ALEXANDER D.</p>
        <div className="space-y-3">
          <div className="flex gap-6 text-xs">
            <span className="text-ash-muted w-16 shrink-0 text-[10px]">email</span>
            <a
              href="mailto:alexanderseto.business@gmail.com"
              className="text-ash-dim hover:text-phosphor transition-colors duration-150"
            >
              alexanderseto.business@gmail.com
            </a>
          </div>
          <div className="flex gap-6 text-xs">
            <span className="text-ash-muted w-16 shrink-0 text-[10px]">linkedin</span>
            <a
              href="https://www.linkedin.com/in/alexseto/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ash-dim hover:text-phosphor transition-colors duration-150"
            >
              linkedin.com/in/alexseto
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function ResumeContent() {
  return (
    <div className="p-6 space-y-10">
      <p className="text-xs">
        <span className="text-phosphor/50">~/seto</span>
        <span className="text-ash-muted"> $ cat </span>
        <span className="text-ash-dim">resume.pdf</span>
      </p>

      {/* Experience */}
      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// experience</p>
        <div className="space-y-7">
          {EXPERIENCE.map((job) => (
            <div key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-ash text-sm">{job.company}</span>
                  <span className="text-ash-muted text-[10px]">{job.location}</span>
                </div>
                <span className="text-ash-muted text-[10px] tabular-nums shrink-0">{job.period}</span>
              </div>
              <p className="text-[11px] text-phosphor/60 tracking-wide mb-2">{job.role}</p>
              {job.bullets.map((b, j) => (
                <p key={j} className="text-ash-dim text-xs leading-relaxed mb-1 flex gap-2">
                  <span className="text-ash-muted shrink-0">›</span>
                  <span>{b}</span>
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-4">// skills</p>
        <div className="space-y-2">
          {SKILLS.map(s => (
            <div key={s.label} className="flex gap-6 text-xs">
              <span className="text-ash-muted w-10 shrink-0">{s.label}</span>
              <span className="text-ash-dim">{s.items}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-4">// education</p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-0.5">
          <span className="text-ash text-sm">Tufts University School of Engineering</span>
          <span className="text-ash-muted text-[10px] tabular-nums">Aug 2018 — May 2022</span>
        </div>
        <p className="text-[11px] text-phosphor/60 tracking-wide mb-1">BS Data Science</p>
        <p className="text-ash-dim text-xs flex gap-2">
          <span className="text-ash-muted">›</span>GPA 3.93
        </p>
      </div>

      {/* Publications */}
      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-4">// publications</p>
        <div className="space-y-4">
          {PUBS.map((p, i) => (
            <div key={i}>
              <p className="text-ash-dim text-xs leading-relaxed flex gap-2">
                <span className="text-ash-muted shrink-0">›</span>
                <span>{p.title}</span>
              </p>
              <p className="text-ash-muted text-[10px] ml-4 mt-0.5">{p.venue}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

// ── Window config ────────────────────────────────────────────────
const FILES = [
  { id: 'overview', name: 'overview', ext: '.log', size: '4.2K', date: 'Mar 22' },
  { id: 'status',   name: 'status',   ext: '.sys', size: '1.8K', date: 'Mar 22' },
  { id: 'resume',   name: 'resume',   ext: '.pdf', size: '89K',  date: 'Mar 15' },
  { id: 'blog',     name: 'blog',     ext: '.md',  size: '12K',  date: 'Mar 10' },
  { id: 'contact',  name: 'contact',  ext: '.txt', size: '512B', date: 'Mar 23' },
]

function StatusContent() {
  const entries = [
    { date: '2026.03.23', note: 'Brooklyn, NY. employed at Yahoo News as ML Engineer II. enjoying the team, in love with the engineering work. surrounded by family and friends. working on projects and looking for new problems.' },
    { date: '2024.11.01', note: 'relocated to New York, NY. new role.' },
    { date: '2022.08.15', note: '████████████████████ [REDACTED]' },
  ]

  return (
    <div className="p-6 space-y-8">
      <p className="text-xs">
        <span className="text-phosphor/50">~/seto</span>
        <span className="text-ash-muted"> $ cat </span>
        <span className="text-ash-dim">status.sys</span>
      </p>

      <div>
        <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// changelog — SETO, ALEXANDER D.</p>
        <div className="space-y-4">
          {entries.map((entry, i) => (
            <div key={entry.date} className="flex gap-4 text-xs">
              <span className="text-phosphor/50 tabular-nums shrink-0 text-[10px] pt-px">{entry.date}</span>
              <span className={`leading-relaxed ${i === 0 ? 'text-ash-dim' : 'text-ash-muted'}`}>{entry.note}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

function getWindowContent(id: string) {
  if (id === 'resume')   return <ResumeContent />
  if (id === 'overview') return <OverviewContent />
  if (id === 'status')   return <StatusContent />
  if (id === 'contact')  return <ContactContent />
  const file = FILES.find(f => f.id === id)!
  return <BlankTerminal name={file.name} ext={file.ext} />
}

function getWindowTitle(id: string) {
  const file = FILES.find(f => f.id === id)!
  return `${file.name}${file.ext} — SETO.SYS`
}

function getDefaultPos(index: number): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 100 + index * 40, y: 80 + index * 30 }
  const x = Math.max(40, window.innerWidth  / 2 - 320) + index * 40
  const y = Math.max(40, window.innerHeight / 2 - 280) + index * 30
  return { x, y }
}

// ── Main component ───────────────────────────────────────────────
interface WinState { id: string; x: number; y: number }

export default function MainLayout() {
  const [openWindows, setOpenWindows] = useState<WinState[]>([])
  const [focusOrder, setFocusOrder]   = useState<string[]>([])

  const focusWindow = (id: string) =>
    setFocusOrder(prev => [...prev.filter(w => w !== id), id])

  const openWindow = (id: string) => {
    if (openWindows.find(w => w.id === id)) {
      focusWindow(id)
      return
    }
    const pos = getDefaultPos(openWindows.length)
    setOpenWindows(prev => [...prev, { id, ...pos }])
    setFocusOrder(prev => [...prev.filter(w => w !== id), id])
  }

  const closeWindow = (id: string) => {
    setOpenWindows(prev => prev.filter(w => w.id !== id))
    setFocusOrder(prev => prev.filter(w => w !== id))
  }

  const zIndexOf = (id: string) => 100 + focusOrder.indexOf(id) * 10

  return (
    <div className="min-h-screen bg-ink">

      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-30 flex items-center justify-between px-8 py-5
                   border-b border-ink-border bg-ink/90 backdrop-blur-sm"
      >
        <span className="text-phosphor text-[11px] tracking-[0.32em]">SETO.SYS</span>
        <span className="text-ash-muted text-[10px] tracking-[0.25em]">FILE: #2847-ALPHA</span>
      </motion.div>

      {/* File listing */}
      <div className="flex items-center justify-center px-8 py-24">
        <div className="w-full max-w-xs font-mono">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs mb-5"
          >
            <span className="text-phosphor/50">~/seto</span>
            <span className="text-ash-muted"> $ </span>
            <span className="text-ash-dim">ls -la</span>
          </motion.p>

          <div className="space-y-0.5">
            {FILES.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.3 }}
                onClick={() => openWindow(f.id)}
                className="flex items-center gap-4 py-1.5 px-2 -mx-2
                           group cursor-pointer
                           hover:bg-ink-elevated transition-colors duration-100"
              >
                <span className="text-ash-muted text-[10px] tabular-nums w-6 shrink-0">{f.size}</span>
                <span className="text-ash-muted text-[10px] w-10 shrink-0">{f.date}</span>
                <span className="text-ash-dim text-sm group-hover:text-phosphor transition-colors duration-100">
                  {f.name}
                </span>
                <span className="text-ash-muted text-sm">{f.ext}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            <TerminalInput />
          </motion.div>
        </div>
      </div>

      {/* Windows */}
      <AnimatePresence>
        {openWindows.map((w) => (
          <TerminalWindow
            key={w.id}
            title={getWindowTitle(w.id)}
            zIndex={zIndexOf(w.id)}
            defaultX={w.x}
            defaultY={w.y}
            onClose={() => closeWindow(w.id)}
            onFocus={() => focusWindow(w.id)}
          >
            {getWindowContent(w.id)}
          </TerminalWindow>
        ))}
      </AnimatePresence>
    </div>
  )
}
