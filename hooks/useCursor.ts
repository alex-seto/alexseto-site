'use client'

import { useEffect } from 'react'
import { MotionValue, useMotionValue, useSpring } from 'framer-motion'

export function useCursor(): { x: MotionValue<number>; y: MotionValue<number> } {
  const rawX = useMotionValue(-600)
  const rawY = useMotionValue(-600)

  const x = useSpring(rawX, { stiffness: 120, damping: 18, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 120, damping: 18, mass: 0.4 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [rawX, rawY])

  return { x, y }
}
