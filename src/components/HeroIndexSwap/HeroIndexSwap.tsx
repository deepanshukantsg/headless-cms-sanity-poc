import { useEffect, useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { fetchHeroTabs, type SanityHeroTab } from '../../lib/sanityClient'
import './HeroIndexSwap.css'

gsap.registerPlugin(ScrollTrigger)

const SPLINE_EMBED = 'https://my.spline.design/nexbotrobotcharacterconcept-QczPeMqOnxzNtLpgW31youVB/'

const CATEGORIES = [
  {
    id: 'liveness',
    label: 'Liveness',
    eyebrow: '01 — Identity Assurance',
    heading: 'Real.\nNot replayed.',
    body: 'Distinguish a live person from a photo, video, or mask in under 80ms. Works in any lighting. Any device.',
    stat: '99.97%',
    statLabel: 'detection accuracy',
    gradient: 'radial-gradient(ellipse at 25% 60%, rgba(244,185,66,0.22) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(224,90,59,0.18) 0%, transparent 55%)',
    accent: '#f4b942',
  },
  {
    id: 'deepfake',
    label: 'Deepfake',
    eyebrow: '02 — Synthetic Media',
    heading: 'Truth, extracted\nfrom noise.',
    body: 'Neural forensics that detect AI-generated faces, voice clones, and manipulated media at inference speed.',
    stat: '98.4%',
    statLabel: 'deepfake recall rate',
    gradient: 'radial-gradient(ellipse at 70% 50%, rgba(224,90,59,0.28) 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(244,185,66,0.18) 0%, transparent 55%)',
    accent: '#e05a3b',
  },
  {
    id: 'age',
    label: 'Age Est.',
    eyebrow: '03 — Regulatory Compliance',
    heading: 'Precision without\na birth certificate.',
    body: 'Estimate age with ±2.1 year MAE from a single frame. Built for age-gating, KYC, and regulated markets.',
    stat: '±2.1yr',
    statLabel: 'mean absolute error',
    gradient: 'radial-gradient(ellipse at 50% 30%, rgba(196,185,154,0.2) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(244,185,66,0.18) 0%, transparent 55%)',
    accent: '#c4b99a',
  },
  {
    id: 'face',
    label: 'Face Match',
    eyebrow: '04 — Continuous Authentication',
    heading: 'One face.\nInstant certainty.',
    body: '1:N search across billions of records. Sub-second matching with explainable confidence scores.',
    stat: '<100ms',
    statLabel: 'P99 match latency',
    gradient: 'radial-gradient(ellipse at 20% 40%, rgba(168,213,181,0.18) 0%, transparent 55%), radial-gradient(ellipse at 75% 60%, rgba(244,185,66,0.2) 0%, transparent 55%)',
    accent: '#a8d5b5',
  },
]

function HeroOrb({ accent }: { accent: string }) {
  return (
    <div className="hero-orb" aria-hidden>
      <svg viewBox="0 0 500 500" fill="none" className="hero-orb__svg">
        {/* Outer glow */}
        <circle cx="250" cy="250" r="210" stroke={accent} strokeOpacity="0.06" strokeWidth="1" />
        <circle cx="250" cy="250" r="170" stroke={accent} strokeOpacity="0.09" strokeWidth="1" />

        {/* Orbit 1 — tilted ellipse, slow */}
        <ellipse cx="250" cy="250" rx="190" ry="70"
          stroke={accent} strokeOpacity="0.25" strokeWidth="1"
          className="hero-orb__ring hero-orb__ring--1" />

        {/* Orbit 2 — different tilt */}
        <ellipse cx="250" cy="250" rx="150" ry="58"
          stroke={accent} strokeOpacity="0.18" strokeWidth="1"
          className="hero-orb__ring hero-orb__ring--2" />

        {/* Orbit 3 — fast, thin */}
        <ellipse cx="250" cy="250" rx="110" ry="42"
          stroke={accent} strokeOpacity="0.12" strokeWidth="1"
          className="hero-orb__ring hero-orb__ring--3" />

        {/* Core sphere gradient sim */}
        <circle cx="250" cy="250" r="72"
          fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="250" cy="250" r="48"
          fill={accent} fillOpacity="0.08" />

        {/* Orbital dots */}
        <circle cx="440" cy="250" r="5" fill={accent} fillOpacity="0.7" className="hero-orb__dot hero-orb__dot--1" />
        <circle cx="250" cy="60"  r="4" fill={accent} fillOpacity="0.5" className="hero-orb__dot hero-orb__dot--2" />
        <circle cx="100" cy="310" r="3.5" fill={accent} fillOpacity="0.4" className="hero-orb__dot hero-orb__dot--3" />

        {/* Data lines from core */}
        {[0, 60, 120, 180, 240, 300].map(deg => {
          const rad = (deg * Math.PI) / 180
          const x1 = 250 + Math.cos(rad) * 72
          const y1 = 250 + Math.sin(rad) * 72
          const x2 = 250 + Math.cos(rad) * 160
          const y2 = 250 + Math.sin(rad) * 160
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={accent} strokeOpacity="0.07" strokeWidth="1" strokeDasharray="4 6" />
        })}
      </svg>

      {/* Central glow */}
      <div className="hero-orb__core" style={{ background: accent }} />
    </div>
  )
}

export function HeroIndexSwap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [sanityTabs, setSanityTabs] = useState<SanityHeroTab[]>([])

  useEffect(() => {
    fetchHeroTabs().then(setSanityTabs)
  }, [])

  const categories = useMemo(() => {
    if (!sanityTabs.length) return CATEGORIES
    return CATEGORIES.map((c, i) => {
      const tab = sanityTabs.find((t) => t.order === i)
      return tab ? { ...c, ...tab } : c
    })
  }, [sanityTabs])

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=400%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(3, Math.floor(self.progress * 4))
          setActiveIndex(idx)
        },
      })
    },
    { scope: containerRef }
  )

  const cat = categories[activeIndex]

  return (
    <section ref={containerRef} className="hero-swap">
      {/* Background gradient crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={cat.id}
          className="hero-swap__bg"
          style={{ background: cat.gradient }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      <div className="hero-swap__layout">
        {/* Left — content */}
        <div className="hero-swap__content">
          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-swap__eyebrow" style={{ color: cat.accent }}>
                {cat.eyebrow}
              </span>
              <h1 className="hero-swap__heading">
                {cat.heading.split('\n').map((line, i) => (
                  <span key={i}>{line}{i < cat.heading.split('\n').length - 1 && <br />}</span>
                ))}
              </h1>
              <p className="hero-swap__body">{cat.body}</p>
              <div className="hero-swap__stat">
                <span className="stat-number" style={{ color: cat.accent }}>{cat.stat}</span>
                <span className="stat-label">{cat.statLabel}</span>
              </div>
              <div className="hero-swap__actions">
                <a href="#" className="btn btn--primary" data-magnetic style={{ background: cat.accent }}>
                  Request demo
                </a>
                <a href="#" className="btn btn--ghost">View docs</a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right — Spline 3D scene */}
        <div className="hero-swap__spline">
          <iframe
            src={SPLINE_EMBED}
            title="3D Robot"
            frameBorder="0"
            allowFullScreen
            className="hero-spline-iframe"
          />
        </div>
      </div>

      {/* Bottom — category nav bar */}
      <div className="hero-swap__nav">
        {categories.map((c, i) => (
          <button
            key={c.id}
            className={`hero-nav-item ${i === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
          >
            <motion.div
              className="hero-nav-bar"
              animate={{ scaleX: i === activeIndex ? 1 : 0, background: c.accent }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="hero-nav-item__num">0{i + 1}</span>
            <span className="hero-nav-item__label">{c.label}</span>
          </button>
        ))}
      </div>

      {/* Mobile: progress dots */}
      <div className="hero-swap__progress">
        {categories.map((_, i) => (
          <motion.div
            key={i}
            className="progress-dot"
            animate={{ scale: i === activeIndex ? 1.4 : 1, opacity: i === activeIndex ? 1 : 0.3 }}
            transition={{ duration: 0.3 }}
            style={{ background: i === activeIndex ? cat.accent : '#fff' }}
          />
        ))}
      </div>
    </section>
  )
}
