'use client'

import React, { useCallback, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface MagicCardProps {
  children: React.ReactNode
  className?: string
  glowFrom?: string
  glowTo?: string
  orbSize?: number
}

/**
 * MagicCard (orb mode) — cursor-tracking radial border & inner orb spotlight
 * styled for RAYA's sage, ivory, and vermilion palette.
 */
export function MagicCard({
  children,
  className = '',
  glowFrom = '#F20B0B',
  glowTo = '#F1EEE3',
  orbSize = 320,
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !cardRef.current) return
      // Skip on touch to prevent high-frequency React re-renders during mobile scroll
      if (e.pointerType === 'touch') return
      const rect = cardRef.current.getBoundingClientRect()
      setPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    },
    [shouldReduceMotion]
  )

  const handlePointerLeave = useCallback(() => {
    setPos(null)
  }, [])

  const isHovering = pos !== null && !shouldReduceMotion

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative rounded-2xl p-[1.5px] transition-shadow duration-300 ${className}`}
    >
      {/* Cursor-tracking glowing border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovering ? 1 : 0,
          background: pos
            ? `radial-gradient(${orbSize}px circle at ${pos.x}px ${pos.y}px, ${glowFrom}, ${glowTo} 45%, transparent 75%)`
            : undefined,
        }}
      />

      {/* Inner card content */}
      <div className="relative h-full w-full rounded-[15px] overflow-hidden">
        {children}

        {/* Inner orb spotlight overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: isHovering ? 1 : 0,
            background: pos
              ? `radial-gradient(${orbSize}px circle at ${pos.x}px ${pos.y}px, rgba(242, 11, 11, 0.18), rgba(241, 238, 227, 0.08) 45%, transparent 75%)`
              : undefined,
          }}
        />
      </div>
    </div>
  )
}
