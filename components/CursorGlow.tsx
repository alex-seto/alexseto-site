'use client'

import { motion, useTransform } from 'framer-motion'
import { useCursor } from '@/hooks/useCursor'

export default function CursorGlow() {
  const { x, y } = useCursor()

  // Offset so the radial gradient is centered on the cursor
  const glowX  = useTransform(x, v => v - 350)
  const glowY  = useTransform(y, v => v - 350)
  const coreX  = useTransform(x, v => v - 100)
  const coreY  = useTransform(y, v => v - 100)

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {/* Wide ambient bloom */}
      <motion.div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(circle, rgba(0,255,65,0.055) 0%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Tight core glow */}
      <motion.div
        style={{
          position: 'absolute',
          width: 200,
          height: 200,
          x: coreX,
          y: coreY,
          background:
            'radial-gradient(circle, rgba(0,255,65,0.09) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
    </div>
  )
}
