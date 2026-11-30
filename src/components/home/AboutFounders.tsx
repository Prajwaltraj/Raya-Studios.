'use client'

import React, { useState } from 'react'
import { TextAnimate } from '@/components/ui/TextAnimate'

interface FounderSlide {
  name: string
  role: string
  image: string
  bgClass?: string
  description: string
  github: string
}

const SLIDES: FounderSlide[] = [
  {
    name: 'Yashaswi PM',
    role: 'Full-Stack Developer',
    image: '/assets/yashaswi.webp',
    bgClass: 'bg-[60%_35%] sm:bg-center',
    description:
      'Yashaswi builds full-stack web applications, from fast, clean front ends to reliable APIs and data pipelines. He cares about performance, clear code, and products people enjoy using.',
    github: 'https://github.com/pmyashaswi-hub',
  },
  {
    name: 'Prajwal T Raj',
    role: 'UI/UX Designer',
    image: '/assets/prajwal.webp',
    bgClass: 'bg-[48%_30%] sm:bg-center',
    description:
      'Prajwal designs interfaces that are simple to use and pleasant to look at. He turns research and ideas into clear layouts, prototypes, and design systems that developers can build from directly.',
    github: 'https://github.com/Prajwaltraj',
  },
]

export function AboutFounders() {
  const [active, setActive] = useState(0)
  const slide = SLIDES[active]

  return (
    <section
      id="about"
      data-header-theme="dark"
      className="relative min-h-[100dvh] h-auto md:h-screen w-full overflow-hidden bg-sage-950 text-ivory py-24 sm:py-28 md:py-0 flex flex-col justify-between"
      aria-label="About the founders"
    >
      {/* Full-bleed background portraits with 700ms opacity crossfade */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.name}
          className={`absolute inset-0 bg-cover bg-no-repeat transition-opacity duration-700 ease-out ${s.bgClass ?? 'bg-center'}`}
          style={{
            backgroundImage: `url('${s.image}')`,
            opacity: idx === active ? 1 : 0,
          }}
          aria-hidden={idx !== active}
        />
      ))}

      {/* Soft sage gradient overlay so ivory text remains crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-sage-950/60 via-sage-900/20 to-sage-950/80 pointer-events-none" />

      {/* Seamless bottom dissolve into ProjectsRing (#262E29) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none z-[5]"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(27, 32, 29, 0.65) 55%, #232B26 100%)',
        }}
      />

      {/* Content layer */}
      <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-8 pt-24 sm:px-10 sm:pb-10 sm:pt-28 lg:px-16">
        {/* Top zone — static headline + active bio */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-16">
          <TextAnimate
            as="h1"
            staggerDelay={0.03}
            className="max-w-md lg:max-w-lg text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-ivory"
          >
            RAYA is the studio you build with each day
          </TextAnimate>

          <p
            key={slide.name}
            className="max-w-xs text-sm sm:text-base font-medium leading-relaxed text-ivory/85 md:pt-2 animate-[fadeIn_0.5s_ease]"
          >
            {slide.description}
          </p>
        </div>

        {/* Bottom zone — avatar picker + meta footer */}
        <div className="flex flex-col gap-6 sm:gap-8">
          {/* Avatar picker row */}
          <div className="flex items-end gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:overflow-visible sm:pb-0">
            {SLIDES.map((s, idx) => {
              const isActive = idx === active
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show ${s.name}`}
                  aria-pressed={isActive}
                  className="flex shrink-0 flex-col items-center gap-2 focus-visible:outline-none group"
                >
                  {/* Active indicator dot */}
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-vermilion transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  {/* Circular thumbnail */}
                  <span
                    className={`block h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full transition-all duration-300 ${
                      isActive
                        ? 'ring-2 ring-vermilion ring-offset-2 ring-offset-sage-950'
                        : 'opacity-70 hover:opacity-100 ring-1 ring-ivory/30'
                    }`}
                  >
                    <img
                      src={s.image}
                      alt={s.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </span>
                </button>
              )
            })}
          </div>

          {/* Meta footer */}
          <div className="border-t border-ivory/25 pt-5 flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                key={`name-${slide.name}`}
                className="text-ivory font-semibold animate-[fadeIn_0.5s_ease]"
              >
                {slide.name}
              </span>

              <span
                key={`role-${slide.role}`}
                className="text-xs sm:text-sm text-ivory/75 font-mono"
              >
                — {slide.role}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-ivory/70 text-xs font-mono">
                Two founders. One studio.
              </span>

              <a
                href={slide.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory underline decoration-vermilion underline-offset-4 transition-colors hover:text-vermilion text-xs sm:text-sm font-mono"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
