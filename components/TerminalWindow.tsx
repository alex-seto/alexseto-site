'use client'

import { motion, useDragControls, useMotionValue } from 'framer-motion'
import { ReactNode } from 'react'

interface Props {
  title: string
  zIndex: number
  defaultX: number
  defaultY: number
  onClose: () => void
  onFocus: () => void
  children: ReactNode
}

export default function TerminalWindow({
  title, zIndex, defaultX, defaultY, onClose, onFocus, children,
}: Props) {
  const dragControls = useDragControls()
  const x = useMotionValue(defaultX)
  const y = useMotionValue(defaultY)

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      style={{ position: 'fixed', top: 0, left: 0, x, y, zIndex }}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      onMouseDown={onFocus}
      className="w-[640px] max-w-[92vw] border border-ink-border
                 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
    >
      {/* Title bar — drag handle */}
      <div
        onPointerDown={(e) => dragControls.start(e)}
        className="bg-ink-elevated px-4 py-2.5 flex items-center gap-2
                   border-b border-ink-border cursor-grab active:cursor-grabbing select-none"
      >
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onClose() }}
          className="w-2.5 h-2.5 rounded-full bg-red-500/50 hover:bg-red-500/90 transition-colors"
        />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
        <span className="w-2.5 h-2.5 rounded-full bg-phosphor/40" />
        <span className="ml-3 font-mono text-ash-muted text-[10px] tracking-widest">
          {title}
        </span>
      </div>

      {/* Content */}
      <div className="bg-ink overflow-y-auto font-mono" style={{ maxHeight: '72vh' }}>
        {children}
      </div>
    </motion.div>
  )
}
