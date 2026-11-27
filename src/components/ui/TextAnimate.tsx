'use client'

import React from 'react'
import { motion, useReducedMotion, Variants } from 'framer-motion'

interface TextAnimateProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  id?: string
  className?: string
  segmentClassName?: string
  gradientColors?: [string, string, string]
  staggerDelay?: number
  delayOffset?: number
  once?: boolean
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function interpolateHex(stops: [string, string, string], t: number): string {
  const clamped = Math.max(0, Math.min(1, t))
  const [c1, c2, localT] =
    clamped < 0.5
      ? [hexToRgb(stops[0]), hexToRgb(stops[1]), clamped * 2]
      : [hexToRgb(stops[1]), hexToRgb(stops[2]), (clamped - 0.5) * 2]

  const r = Math.round(c1[0] + (c2[0] - c1[0]) * localT)
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * localT)
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * localT)
  return `rgb(${r}, ${g}, ${b})`
}

export function TextAnimate({
  children,
  as = 'h2',
  id,
  className = '',
  segmentClassName = '',
  gradientColors,
  staggerDelay = 0.045,
  delayOffset = 0,
  once = true,
}: TextAnimateProps) {
  const shouldReduceMotion = useReducedMotion()
  const Tag = as

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={className}>
        {gradientColors ? (
          <span
            style={{
              backgroundImage: `linear-gradient(to right, ${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {children}
          </span>
        ) : (
          <span className={segmentClassName}>{children}</span>
        )}
      </Tag>
    )
  }

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
      rotate: 45,
      scale: 0.5,
    },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: {
        delay: delayOffset + i * staggerDelay,
        duration: 0.4,
        y: {
          type: 'spring',
          damping: 12,
          stiffness: 200,
          mass: 0.8,
        },
        rotate: {
          type: 'spring',
          damping: 8,
          stiffness: 150,
        },
        scale: {
          type: 'spring',
          damping: 10,
          stiffness: 300,
        },
      },
    }),
  }

  const words = children.split(' ')
  const totalChars = Math.max(1, words.join('').length - 1)
  let charIndex = 0

  return (
    <Tag id={id} aria-label={children} className={className}>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once, amount: 0.25 }}
        className="inline"
      >
        {words.map((word, wIdx) => (
          <React.Fragment key={`${word}-${wIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, cIdx) => {
                const idx = charIndex++
                const charColor = gradientColors
                  ? interpolateHex(gradientColors, idx / totalChars)
                  : undefined
                return (
                  <motion.span
                    key={`${idx}-${cIdx}`}
                    custom={idx}
                    variants={variants}
                    style={charColor ? { color: charColor } : undefined}
                    className={`inline-block will-change-transform ${segmentClassName}`}
                  >
                    {char}
                  </motion.span>
                )
              })}
            </span>
            {wIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
