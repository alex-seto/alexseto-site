'use client'

import { motion } from 'framer-motion'

const EXPERIENCE = [
  {
    company: 'Yahoo News',
    location: 'New York, NY',
    role: 'Machine Learning Engineer II',
    period: 'Nov 2024 — Present',
    bullets: [],
  },
  {
    company: 'DraftKings Inc.',
    location: 'Boston, MA',
    role: 'Senior Data Science Engineer',
    period: 'Aug 2022 — Nov 2024',
    bullets: [
      'Causal inference models (HTE, offline policy eval) for targeting & personalization',
      'ML infra across EKS/AWS Batch — acting tech lead of DS Marketing team',
    ],
  },
  {
    company: 'Quantum Analytica',
    location: 'Boston, MA',
    role: 'Data Scientist',
    period: 'Dec 2021 — Mar 2023',
    bullets: [
      'Data engineering pipelines via Databricks + AWS from diverse industry sources',
      'Unsupervised learning (clustering, dim. reduction) presented to stakeholders',
    ],
  },
  {
    company: 'Ahold Delhaize USA',
    location: 'Quincy, MA',
    role: 'ML Ops, Emerging Technologies Co-Op',
    period: 'Jan 2021 — Aug 2021',
    bullets: [
      'Automated deployment frameworks for real-time ML apps in AKS via Seldon',
      'Multi-modal grocery image classification/search app with full CI/CD pipeline',
    ],
  },
  {
    company: 'Tufts University',
    location: 'Medford, MA',
    role: 'Research Assistant',
    period: 'Sep 2018 — Jun 2022',
    bullets: [
      'Urban Planning dept: Twitter bot detection around mixed-use developments (published)',
      'Mechanical Engineering dept: sustainable development analysis, presented AGU 2020',
      'Computer Science dept: biological pathway visualisation via KEGG database parsing',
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
  {
    title: 'Quantitative Assessment of Intl. Collaboration on UN Sustainable Development Goals',
    venue: 'AGU Fall Meeting 2020',
  },
  {
    title: 'The role of bots in U.S. Real estate development online communication',
    venue: 'Computers, Environment and Urban Systems — Vol. 99, 2023',
  },
  {
    title: 'Replay Evaluation for Contextual Multi-Armed Bandits in TF Agents',
    venue: 'DS Capstone — Peapod Digital Labs',
  },
]

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.4, delay },
})

export default function Resume() {
  return (
    <section id="resume" className="min-h-screen px-8 lg:px-16 py-24 border-b border-ink-border font-mono">

      {/* Header */}
      <motion.div {...rise(0)} className="mb-12">
        <div className="flex items-center gap-4 text-ash-muted text-[10px] tracking-[0.3em] mb-3">
          <span>03 / 04</span>
          <div className="flex-1 h-px bg-ink-border" />
        </div>
        <p className="text-xs">
          <span className="text-phosphor/50">~/seto</span>
          <span className="text-ash-muted"> $ cat </span>
          <span className="text-ash-dim">resume.pdf</span>
        </p>
      </motion.div>

      <div className="max-w-3xl space-y-14">

        {/* Experience */}
        <motion.div {...rise(0.05)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// experience</p>
          <div className="space-y-8">
            {EXPERIENCE.map((job, i) => (
              <motion.div key={job.company} {...rise(0.08 + i * 0.06)}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-0.5">
                  <div className="flex items-baseline gap-2.5">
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
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div {...rise(0.1)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// skills</p>
          <div className="space-y-2.5">
            {SKILLS.map(s => (
              <div key={s.label} className="flex gap-6 text-xs">
                <span className="text-ash-muted w-10 shrink-0">{s.label}</span>
                <span className="text-ash-dim">{s.items}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div {...rise(0.12)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// education</p>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-0.5">
            <span className="text-ash text-sm">Tufts University School of Engineering</span>
            <span className="text-ash-muted text-[10px] tabular-nums">Aug 2018 — May 2022</span>
          </div>
          <p className="text-[11px] text-phosphor/60 tracking-wide mb-1">BS Data Science</p>
          <p className="text-ash-dim text-xs">
            <span className="text-ash-muted mr-2">›</span>GPA 3.93
          </p>
        </motion.div>

        {/* Publications */}
        <motion.div {...rise(0.14)}>
          <p className="text-[10px] text-ash-muted tracking-[0.3em] mb-5">// publications</p>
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
        </motion.div>

      </div>
    </section>
  )
}
