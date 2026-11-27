'use client'

import React from 'react'
import './services-stage.css'

// 7-row LED bitmap glyphs from specification
const GLYPHS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['010', '110', '010', '010', '010', '010', '111'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '10000', '11110', '00001', '00001', '11110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '.': ['0', '0', '0', '0', '0', '0', '1'],
  'I': ['111', '010', '010', '010', '010', '010', '111'],
  'a': ['00000', '00000', '01110', '00001', '01111', '10001', '01111'],
  'e': ['00000', '00000', '01110', '10001', '11111', '10000', '01110'],
  'g': ['00000', '00000', '01111', '10001', '01111', '00001', '01110'],
  'i': ['1', '0', '1', '1', '1', '1', '1'],
  'l': ['10', '10', '10', '10', '10', '10', '01'],
  'n': ['00000', '00000', '11110', '10001', '10001', '10001', '10001'],
  't': ['010', '010', '111', '010', '010', '010', '001'],
  'r': ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
}

function LedDots({
  text,
  isWord = false,
  dotRadius = 1.55,
}: {
  text: string
  isWord?: boolean
  dotRadius?: number
}) {
  const pitchX = isWord ? 4 : 5
  const pitchY = 4
  const gap = 1
  const circles: Array<{ cx: number; cy: number }> = []
  let x = 0

  for (const ch of text) {
    const rows = GLYPHS[ch]
    if (!rows) continue
    const cols = rows[0].length
    for (let y = 0; y < rows.length; y++) {
      for (let col = 0; col < cols; col++) {
        if (rows[y][col] === '1') {
          circles.push({
            cx: x + col * pitchX + 1.55,
            cy: y * pitchY + 1.55,
          })
        }
      }
    }
    x += cols * pitchX + gap * pitchX
  }

  const width = Math.max(1, x - gap * pitchX + 3.1)

  return (
    <svg
      className="dot-svg"
      viewBox={`0 0 ${width} 28`}
      fill="currentColor"
      aria-hidden="true"
    >
      {circles.map((c, idx) => (
        <circle key={idx} cx={c.cx} cy={c.cy} r={dotRadius} />
      ))}
    </svg>
  )
}

const GAUGE_TICKS = Array.from({ length: 23 }, (_, i) => {
  const angle = ((190 + i * 5) * Math.PI) / 180
  const outer = 142
  const inner = i % 5 === 0 ? 129 : 133
  return {
    x1: 163 + Math.cos(angle) * inner,
    y1: 163 + Math.sin(angle) * inner,
    x2: 163 + Math.cos(angle) * outer,
    y2: 163 + Math.sin(angle) * outer,
    width: i % 5 === 0 ? 1.5 : 1,
  }
})

export function ServicesMatrix({
  onSelectService,
}: {
  onSelectService?: (serviceKey: string) => void
}) {
  const scrollToContact = (key: string) => {
    if (onSelectService) onSelectService(key)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="services"
      className="services-stage snap-start"
      aria-label="Services and stack"
    >
      {/* Looping CloudFront stage background videos (wide + narrow) */}
      <video
        className="stage-motion stage-motion--wide"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5c3ec08f-2dbf-4c0a-8588-f6106a789443.webp"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_125226_45cb4f38-aa7e-47e1-885d-ae0b69745369.mp4"
      />
      <video
        className="stage-motion stage-motion--narrow"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0f4926a4-e660-4df2-9195-2bfb3e341bdd.webp"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_125242_daae1570-386d-4bd5-8896-80499e2371e0.mp4"
      />

      {/* Shared SVG Noise Filter */}
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute', overflow: 'hidden' }}
        aria-hidden="true"
      >
        <defs>
          <filter id="cardNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".54"
              numOctaves="3"
              seed="27"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.8" intercept="-0.25" />
              <feFuncG type="linear" slope="1.8" intercept="-0.25" />
              <feFuncB type="linear" slope="1.8" intercept="-0.25" />
              <feFuncA type="table" tableValues="0 .52" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      {/* Masthead */}
      <div className="masthead">
        <h2 className="headline">
          <span className="headline__line">
            Built for{' '}
            <span className="dot-word" aria-label="Intelligent">
              <LedDots text="Intelligent" isWord dotRadius={1.8} />
            </span>
          </span>
          <span className="headline__line">Performance</span>
        </h2>

        <p className="intro">
          Every capability is engineered for speed, scale and
          <br className="desktop-break" /> contextual understanding, giving your
          product the foundation
          <br className="desktop-break" /> to reason, design and automate in
          production.
        </p>
      </div>

      {/* Three 429x554 Rigid Glass Cards */}
      <div className="srv-cards" aria-label="Service capabilities">
        {/* CARD 1: Full-Stack Development */}
        <article className="srv-card srv-card--speed">
          <video
            className="card__media"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/167977c6-8539-46b1-9a15-8dba566f50b8.png"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_130045_1a612b69-4854-4b34-8043-ccb91f2c60af.mp4"
          />
          <svg className="card__grain" viewBox="0 0 429 554" aria-hidden="true">
            <rect width="429" height="554" filter="url(#cardNoise)" />
          </svg>

          <h3 className="card__title">
            Full-Stack Development
            <br />
            We build.
          </h3>

          {/* Gauge SVG (Sage & Vermilion) */}
          <svg className="gauge" viewBox="0 0 326 326" aria-hidden="true">
            <defs>
              <linearGradient id="gaugeArc" gradientUnits="userSpaceOnUse" x1="7" y1="136" x2="312" y2="109">
                <stop offset="0" stopColor="#F1EEE3" stopOpacity="0.1" />
                <stop offset="0.15" stopColor="#F20B0B" stopOpacity="0.6" />
                <stop offset="0.55" stopColor="#F20B0B" stopOpacity="0.95" />
                <stop offset="0.85" stopColor="#F1EEE3" stopOpacity="0.8" />
                <stop offset="1" stopColor="#F1EEE3" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="radarBeam" cx="163" cy="163" r="145" gradientUnits="userSpaceOnUse">
                <stop offset="0.3" stopColor="#F20B0B" stopOpacity="0" />
                <stop offset="0.7" stopColor="#F20B0B" stopOpacity="0.12" />
                <stop offset="1" stopColor="#F1EEE3" stopOpacity="0.08" />
              </radialGradient>
            </defs>
            <path
              d="M6.91 135.48A158.5 158.5 0 0 1 311.94 108.79"
              fill="none"
              strokeWidth="2.2"
              strokeLinecap="round"
              stroke="url(#gaugeArc)"
            />
            <path
              d="M19.22 137.65A146 146 0 0 1 236 36.56"
              fill="none"
              strokeWidth="1.15"
              stroke="rgba(241, 238, 227, 0.32)"
            />
            <path
              d="M238 33.1A150 150 0 0 1 277.9 66.6L199.8 119.5A55 55 0 0 0 190.5 115.4Z"
              fill="url(#radarBeam)"
            />
            <g>
              {GAUGE_TICKS.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke="rgba(241, 238, 227, 0.36)"
                  strokeWidth={t.width}
                />
              ))}
            </g>
          </svg>

          <div className="metric metric--speed">
            <span className="dot-number">
              <LedDots text="118" dotRadius={2.05} />
            </span>
            <span className="metric__unit">ms</span>
          </div>

          <p className="caption">
            Web apps, REST APIs,
            <br />
            databases &amp; deployment
          </p>

          <button
            type="button"
            className="learn-more"
            onClick={() => scrollToContact('Full-Stack')}
          >
            Get a quote
          </button>
        </article>

        {/* CARD 2: UI/UX Design */}
        <article className="srv-card srv-card--context">
          <video
            className="card__media"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0446d1d5-e65e-4db5-8090-3e30d09afc43.png"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_130054_dd005674-d693-4d81-80a5-357f7f10b3a3.mp4"
          />
          <svg className="card__grain" viewBox="0 0 429 554" aria-hidden="true">
            <rect width="429" height="554" filter="url(#cardNoise)" />
          </svg>

          <h3 className="card__title">
            UI/UX Design
            <br />
            We design.
          </h3>

          {/* Glass Context Window */}
          <div className="context-window" aria-hidden="true">
            <div className="window-lines">
              <span
                style={{
                  display: 'block',
                  height: 'calc(6 * var(--u))',
                  borderRadius: 'calc(2.5 * var(--u))',
                  background: 'rgba(241, 238, 227, 0.78)',
                  width: '29%',
                  marginBottom: 'calc(3 * var(--u))',
                }}
              />
              <span
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'calc(22 * var(--u))',
                  borderRadius: 'calc(6 * var(--u))',
                  background:
                    'linear-gradient(90deg, rgba(241,238,227,0.75), rgba(241,238,227,0.35) 55%, rgba(242,11,11,0.55))',
                }}
              />
              <span
                style={{
                  display: 'block',
                  height: 'calc(6 * var(--u))',
                  borderRadius: 'calc(2.5 * var(--u))',
                  background: 'rgba(241, 238, 227, 0.5)',
                  width: '86%',
                  marginTop: 'calc(3 * var(--u))',
                }}
              />
            </div>
          </div>

          <div className="metric metric--context">
            <span className="dot-number">
              <LedDots text="2.4" dotRadius={2.32} />
            </span>
            <span className="metric__unit">M</span>
          </div>

          <p className="caption">
            Research, wireframes,
            <br />
            prototypes &amp; design systems
          </p>

          <button
            type="button"
            className="learn-more"
            onClick={() => scrollToContact('UI/UX design')}
          >
            Get a quote
          </button>
        </article>

        {/* CARD 3: Automation Solutions */}
        <article className="srv-card srv-card--connections">
          <video
            className="card__media"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/da8d0242-4dee-4f6d-813f-a5887e86ad77.png"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_130103_7550f407-f14b-40a6-9616-7a26d7a8bd9f.mp4"
          />
          <svg className="card__grain" viewBox="0 0 429 554" aria-hidden="true">
            <rect width="429" height="554" filter="url(#cardNoise)" />
          </svg>

          <h3 className="card__title">
            Automation Solutions
            <br />
            We automate.
          </h3>

          {/* Connections Map SVG */}
          <svg
            className="connections-map"
            viewBox="0 0 429 238"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="none" stroke="#F1EEE3" strokeWidth="1">
              <path opacity="0.22" d="M0 5H128c27 0 36 7 39 26 2 16 9 22 24 22h106c16 0 23-8 25-25 2-16 10-23 31-23h76" />
              <path opacity="0.32" d="M0 117h46c15 0 22 8 26 25 5 23 12 31 31 31h174c18 0 25-8 30-31 4-17 11-25 26-25h96" />
              <path opacity="0.36" d="M0 173h87c15 0 22 7 27 25 4 15 11 22 28 22h140c17 0 25-7 29-22 5-18 12-25 28-25h90" />
              <path opacity="0.18" d="M0 228h120c17 0 25-5 28-18 4-15 10-20 28-20h81c18 0 25 6 28 20 4 13 11 18 28 18h116" />
              <path opacity="0.24" d="M0 5H429M0 61H429M0 117H429" />
            </g>
            <g fill="none" stroke="#F1EEE3" strokeWidth="1.2">
              <path opacity="0.55" d="M0 61h95c14 0 22-6 27-20 4-13 12-20 27-20h115c15 0 23 6 27 20 5 14 13 20 28 20h110" />
              <path opacity="0.92" d="M0 117h88c15 0 22-8 25-25 4-24 12-31 31-31h129c20 0 27 7 31 31 3 17 10 25 26 25h99" />
            </g>
            <circle cx="45" cy="117" r="6.5" fill="#F1EEE3" />
            <circle cx="133" cy="61" r="6.5" fill="#F20B0B" />
            <circle cx="189" cy="61" r="6.5" fill="#F1EEE3" />
            <circle cx="319" cy="61" r="6.5" fill="#F20B0B" />
            <circle cx="319" cy="117" r="6.5" fill="#F1EEE3" />
          </svg>

          <div className="metric metric--connections">
            <span className="dot-number">
              <LedDots text="16" dotRadius={1.55} />
            </span>
            <span className="metric__unit">K</span>
          </div>

          <p className="caption">
            Workflows, APIs, AI assistants
            <br />
            &amp; automated reporting
          </p>

          <button
            type="button"
            className="learn-more"
            onClick={() => scrollToContact('Automation Solutions')}
          >
            Get a quote
          </button>
        </article>
      </div>
    </section>
  )
}
