'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface BootLine {
  text: string
  speed: number   // ms per character (0 = instant / empty line)
  color?: 'green' | 'amber' | 'red' | 'dim' | 'default'
}

const LINES: BootLine[] = [
  { text: '> SYS BOOT v4.2.1', speed: 45, color: 'green' },
  { text: '> INITIALIZING SECURE CONNECTION...', speed: 32, color: 'green' },
  { text: '> ENCRYPTION: AES-256 .............. [OK]', speed: 22, color: 'green' },
  { text: '> FIREWALL BYPASS: ROUTING .........',   speed: 22, color: 'dim' },
  { text: '> FIREWALL BYPASS .................. [OK]', speed: 22, color: 'green' },
  { text: '', speed: 0 },
  { text: '  ██████████████████████ LOADING [100%]', speed: 10, color: 'green' },
  { text: '', speed: 0 },
  { text: '╔══════════════════════════════════════════╗', speed: 8, color: 'amber' },
  { text: '║   ⚠  CLASSIFIED — LEVEL 5 ACCESS ONLY   ║', speed: 18, color: 'amber' },
  { text: '║       UNAUTHORIZED ACCESS PROHIBITED     ║', speed: 18, color: 'red' },
  { text: '╚══════════════════════════════════════════╝', speed: 8, color: 'amber' },
  { text: '', speed: 0 },
  { text: '  FILE REF:    #2847-ALPHA', speed: 24, color: 'dim' },
  { text: '  SUBJECT:     ALEXANDER SETO', speed: 24, color: 'default' },
  { text: '  LOCATION:    BROOKLYN, NY  [40.6782°N, 73.9442°W]', speed: 18, color: 'dim' },
  { text: '  STATUS:      ██████ [ACTIVE]', speed: 24, color: 'green' },
  { text: '  CLEARANCE:   ████████████ [VERIFIED]', speed: 24, color: 'green' },
  { text: '  LAST SYNC:   2026-03-22T23:47:03Z', speed: 24, color: 'dim' },
  { text: '', speed: 0 },
  { text: '> IDENTITY CONFIRMED. ACCESS GRANTED.', speed: 28, color: 'green' },
]

const COLOR_MAP: Record<string, string> = {
  green:   'text-phosphor',
  amber:   'text-amber-400',
  red:     'text-red-400/70',
  dim:     'text-ash-dim',
  default: 'text-ash',
}

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [completedLines, setCompletedLines] = useState<BootLine[]>([])
  const [lineIdx, setLineIdx]               = useState(0)
  const [charCount, setCharCount]           = useState(0)
  const [allDone, setAllDone]               = useState(false)
  const [showButton, setShowButton]         = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll terminal
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [completedLines, charCount])

  // Show button after all lines are done
  useEffect(() => {
    if (!allDone) return
    const t = setTimeout(() => setShowButton(true), 700)
    return () => clearTimeout(t)
  }, [allDone])

  // Typing state machine
  useEffect(() => {
    if (allDone) return

    if (lineIdx >= LINES.length) {
      setAllDone(true)
      return
    }

    const line = LINES[lineIdx]

    // Empty line — add instantly with tiny delay
    if (line.text === '') {
      const t = setTimeout(() => {
        setCompletedLines(prev => [...prev, line])
        setCharCount(0)
        setLineIdx(i => i + 1)
      }, 60)
      return () => clearTimeout(t)
    }

    // Line complete — commit and move on
    if (charCount >= line.text.length) {
      const t = setTimeout(() => {
        setCompletedLines(prev => [...prev, line])
        setCharCount(0)
        setLineIdx(i => i + 1)
      }, 90)
      return () => clearTimeout(t)
    }

    // Type next character
    const t = setTimeout(() => {
      setCharCount(c => c + 1)
    }, line.speed)
    return () => clearTimeout(t)
  }, [lineIdx, charCount, allDone])

  const currentLine = lineIdx < LINES.length ? LINES[lineIdx] : null

  return (
    <div className="min-h-screen bg-ink flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl">
        {/* Terminal window */}
        <div className="border border-ink-border rounded-sm overflow-hidden shadow-2xl shadow-black/60">
          {/* Title bar */}
          <div className="bg-ink-elevated px-4 py-2.5 flex items-center gap-2 border-b border-ink-border">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-phosphor/50" />
            <span className="ml-3 text-ash-muted text-xs tracking-widest select-none">
              SETO_OS — SECURE_TERMINAL v4.2.1
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={scrollRef}
            className="bg-ink p-5 sm:p-7 h-72 sm:h-80 overflow-y-auto leading-relaxed text-[13px] sm:text-sm"
          >
            {completedLines.map((line, i) => (
              <div
                key={i}
                className={`min-h-[1.6rem] ${COLOR_MAP[line.color ?? 'default']}`}
              >
                {line.text}
              </div>
            ))}

            {!allDone && currentLine && currentLine.text !== '' && (
              <div className={`min-h-[1.6rem] ${COLOR_MAP[currentLine.color ?? 'default']}`}>
                {currentLine.text.slice(0, charCount)}
                <span className="animate-blink">█</span>
              </div>
            )}
          </div>
        </div>

        {/* Access button */}
        <div className="mt-10 flex flex-col items-center gap-3">
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: [0, 1, 0.6, 1, 0.7, 1], y: 0 }}
              transition={{ duration: 0.5, times: [0, 0.15, 0.35, 0.55, 0.75, 1] }}
              onClick={onComplete}
              className="group relative border border-phosphor text-phosphor font-mono text-xs sm:text-sm
                         px-10 py-3.5 tracking-[0.25em] uppercase
                         hover:bg-phosphor hover:text-ink
                         transition-all duration-200
                         focus:outline-none focus:ring-1 focus:ring-phosphor focus:ring-offset-2 focus:ring-offset-ink"
            >
              [ ACCESS FILE ]
              <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">→</span>
            </motion.button>
          )}

          {showButton && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[10px] text-ash-muted tracking-widest"
            >
              SECURE CONNECTION ESTABLISHED — ALL ACTIVITY LOGGED
            </motion.p>
          )}
        </div>
      </div>
    </div>
  )
}
