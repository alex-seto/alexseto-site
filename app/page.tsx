'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BootSequence from '@/components/BootSequence'
import MainLayout from '@/components/MainLayout'
import CursorGlow from '@/components/CursorGlow'

type Phase = 'boot' | 'main'

export default function Home() {
  const [phase, setPhase] = useState<Phase>('boot')

  return (
    <div className="relative min-h-screen bg-ink overflow-hidden">
      <CursorGlow />
      <AnimatePresence mode="wait">
        {phase === 'boot' ? (
          <motion.div
            key="boot"
            exit={{ opacity: 0, scale: 1.015, filter: 'blur(10px)' }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          >
            <BootSequence onComplete={() => setPhase('main')} />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0, filter: 'blur(4px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <MainLayout />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
