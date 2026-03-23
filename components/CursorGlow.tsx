'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface Ripple { id: number; x: number; y: number }

export default function CursorGlow() {
  const rawX = useMotionValue(-800)
  const rawY = useMotionValue(-800)
  const [ripples, setRipples] = useState<Ripple[]>([])

  useEffect(() => {
    const onMove = (e: MouseEvent) => { rawX.set(e.clientX); rawY.set(e.clientY) }
    const onDown = (e: MouseEvent) => {
      setRipples(prev => [...prev, { id: Date.now(), x: e.clientX, y: e.clientY }])
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
    }
  }, [rawX, rawY])

  const removeRipple = useCallback((id: number) => {
    setRipples(prev => prev.filter(r => r.id !== id))
  }, [])

  const slowX = useSpring(rawX, { stiffness: 40,  damping: 12, mass: 1.8 })
  const slowY = useSpring(rawY, { stiffness: 40,  damping: 12, mass: 1.8 })
  const midX  = useSpring(rawX, { stiffness: 90,  damping: 16, mass: 0.9 })
  const midY  = useSpring(rawY, { stiffness: 90,  damping: 16, mass: 0.9 })
  const fastX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.4 })
  const fastY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.4 })

  const b1x = useTransform(slowX, v => v - 450)
  const b1y = useTransform(slowY, v => v - 450)
  const b2x = useTransform(midX,  v => v - 260)
  const b2y = useTransform(midY,  v => v - 260)
  const b3x = useTransform(fastX, v => v - 110)
  const b3y = useTransform(fastY, v => v - 110)

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">

      {/* Bloom layers */}
      <motion.div style={{
        position: 'absolute', width: 900, height: 900, x: b1x, y: b1y,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,65,0.07) 0%, rgba(0,255,65,0.025) 35%, transparent 65%)',
      }} />
      <motion.div style={{
        position: 'absolute', width: 520, height: 520, x: b2x, y: b2y,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,65,0.11) 0%, rgba(0,255,65,0.04) 40%, transparent 65%)',
      }} />
      <motion.div style={{
        position: 'absolute', width: 220, height: 220, x: b3x, y: b3y,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,255,65,0.18) 0%, rgba(0,255,65,0.06) 45%, transparent 70%)',
      }} />

      {/* Click ripples */}
      {ripples.map(r => (
        <motion.div
          key={r.id}
          style={{ position: 'absolute', border: '1px solid rgba(0,255,65,0.7)' }}
          initial={{ width: 8, height: 8, x: r.x - 4, y: r.y - 4, opacity: 1 }}
          animate={{ width: 52, height: 52, x: r.x - 26, y: r.y - 26, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          onAnimationComplete={() => removeRipple(r.id)}
        />
      ))}

      {/* Arrow cursor — hotspot at tip (0,0) */}
      <motion.div style={{ position: 'absolute', x: fastX, y: fastY }}>
        <svg width="14" height="18" viewBox="0 0 14 18" overflow="visible">
          <path
            d="M0,0 L0,13 L3.5,10 L5.5,15.5 L7.5,14.5 L5.5,9 L9.5,9 Z"
            fill="rgba(0,0,0,0.85)"
            stroke="rgba(224,224,224,0.5)"
            strokeWidth="0.75"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  )
}
