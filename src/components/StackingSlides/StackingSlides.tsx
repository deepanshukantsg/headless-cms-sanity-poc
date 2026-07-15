import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import './StackingSlides.css'

gsap.registerPlugin(ScrollTrigger)

const SLIDES = [
  {
    id: 'enterprise',
    category: 'Enterprise',
    heading: 'Built for\nthe most\ndemanding\nenvironments.',
    body: 'Fortune 500 financial institutions, government agencies, and high-traffic platforms run Veridian at scale. Zero SLA breaches in 3 years of production.',
    stat: '99.99%', statLabel: 'uptime SLA',
    accent: '#f4b942',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=900&q=80&auto=format&fit=crop',
    overlay: 'rgba(30,20,5,0.75)',
    shape: 'enterprise',
  },
  {
    id: 'fraud',
    category: 'Fraud Prevention',
    heading: 'Fraud\nnever\nrests.\nNeither do\nwe.',
    body: 'Continuous model updates ship weekly. Every new generative attack vector is in our training pipeline within 72 hours of public disclosure.',
    stat: '72hrs', statLabel: 'model update cycle',
    accent: '#e05a3b',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=900&q=80&auto=format&fit=crop',
    overlay: 'rgba(35,12,5,0.75)',
    shape: 'fraud',
  },
  {
    id: 'compliance',
    category: 'Compliance',
    heading: 'Regulated\nmarkets\nneed\ncertainty.',
    body: 'GDPR, CCPA, ISO 27001, SOC 2 Type II. No biometric data stored server-side. Audit-ready from day one.',
    stat: '40+', statLabel: 'regulatory frameworks',
    accent: '#c4b99a',
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=900&q=80&auto=format&fit=crop',
    overlay: 'rgba(20,18,14,0.75)',
    shape: 'compliance',
  },
  {
    id: 'scale',
    category: 'Global Scale',
    heading: 'Two\nbillion\nverifications\nand counting.',
    body: '195 countries. 60 languages. Edge inference nodes on every continent. Latency under 100ms regardless of where your users are.',
    stat: '2B+', statLabel: 'verifications processed',
    accent: '#a8d5b5',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=900&q=80&auto=format&fit=crop',
    overlay: 'rgba(10,20,14,0.75)',
    shape: 'scale',
  },
]

// Animated SVG scene per slide
function SlideScene({ shape, accent }: { shape: string; accent: string }) {
  if (shape === 'enterprise') return (
    <svg viewBox="0 0 480 540" fill="none" className="slide-scene">
      <rect x="60" y="100" width="360" height="340" rx="12" stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
      <rect x="100" y="140" width="120" height="80" rx="6" fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />
      <rect x="100" y="240" width="120" height="80" rx="6" fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />
      <rect x="100" y="340" width="120" height="80" rx="6" fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />
      <rect x="260" y="140" width="160" height="280" rx="6" fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.25" strokeWidth="1" />
      {[0,1,2,3,4].map(i => (
        <line key={i} x1="275" y1={165 + i * 48} x2="405" y2={165 + i * 48} stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
      ))}
      <circle cx="420" cy="100" r="60" stroke={accent} strokeOpacity="0.1" strokeWidth="1" fill="none" />
      <circle cx="420" cy="100" r="40" stroke={accent} strokeOpacity="0.15" strokeWidth="1" fill={accent} fillOpacity="0.06" />
      <path d="M395 100 L420 80 L445 100 L420 120 Z" fill={accent} fillOpacity="0.25" />
    </svg>
  )

  if (shape === 'fraud') return (
    <svg viewBox="0 0 480 540" fill="none" className="slide-scene">
      <circle cx="240" cy="270" r="180" stroke={accent} strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="240" cy="270" r="120" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
      <circle cx="240" cy="270" r="60" fill={accent} fillOpacity="0.08" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />
      {[0,1,2,3,4,5,6,7].map(i => {
        const angle = (i / 8) * Math.PI * 2
        const x1 = 240 + Math.cos(angle) * 60
        const y1 = 270 + Math.sin(angle) * 60
        const x2 = 240 + Math.cos(angle) * 180
        const y2 = 270 + Math.sin(angle) * 180
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeOpacity="0.1" strokeWidth="1" />
      })}
      <path d="M200 220 L240 160 L280 220 L260 220 L260 320 L220 320 L220 220 Z" fill={accent} fillOpacity="0.15" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
      <rect x="100" y="380" width="280" height="4" rx="2" fill={accent} fillOpacity="0.2" />
      <rect x="140" y="400" width="200" height="4" rx="2" fill={accent} fillOpacity="0.12" />
    </svg>
  )

  if (shape === 'compliance') return (
    <svg viewBox="0 0 480 540" fill="none" className="slide-scene">
      <rect x="80" y="80" width="320" height="380" rx="16" stroke={accent} strokeOpacity="0.12" strokeWidth="1" />
      <path d="M240 120 L300 150 L300 220 C300 265 275 300 240 320 C205 300 180 265 180 220 L180 150 Z" fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.3" strokeWidth="1.5" />
      <path d="M210 225 L230 245 L270 205" stroke={accent} strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {[0,1,2,3].map(i => (
        <g key={i}>
          <circle cx="130" cy={380 + i * 0} r="4" fill={accent} fillOpacity="0.4" />
          <rect x="145" y={372 + i * 24} width="240" height="8" rx="4" fill={accent} fillOpacity="0.06" />
        </g>
      ))}
      <rect x="100" y="368" width="280" height="100" rx="8" stroke={accent} strokeOpacity="0.1" strokeWidth="1" fill="none" />
    </svg>
  )

  return (
    <svg viewBox="0 0 480 540" fill="none" className="slide-scene">
      {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
        const cols = 4
        const col = i % cols
        const row = Math.floor(i / cols)
        return (
          <rect key={i} x={80 + col * 80} y={80 + row * 80} width="64" height="64" rx="8"
            fill={accent} fillOpacity={0.04 + (i % 5) * 0.03}
            stroke={accent} strokeOpacity={0.08 + (i % 3) * 0.06} strokeWidth="1" />
        )
      })}
      <circle cx="240" cy="270" r="88" fill={accent} fillOpacity="0.07" stroke={accent} strokeOpacity="0.2" strokeWidth="1.5" />
      <circle cx="240" cy="270" r="52" fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="240" cy="248" r="22" fill={accent} fillOpacity="0.2" />
      <path d="M200 306 Q240 284 280 306" stroke={accent} strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function AnimatedHeading({ text, accent }: { text: string; accent: string }) {
  const lines = text.split('\n')
  return (
    <h2 className="stacking__heading">
      {lines.map((line, li) => (
        <span key={`${line}-${li}`} className="heading-line">
          <motion.span
            className="heading-line-inner"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-60%', opacity: 0 }}
            transition={{
              duration: 0.65,
              delay: li * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h2>
  )
}

export function StackingSlides() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const prevIndex = useRef(0)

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
          const idx = Math.min(SLIDES.length - 1, Math.floor(self.progress * SLIDES.length))
          if (idx !== prevIndex.current) {
            prevIndex.current = idx
            setActiveIndex(idx)
          }
        },
      })
    },
    { scope: containerRef }
  )

  const slide = SLIDES[activeIndex]

  return (
    <section ref={containerRef} className="stacking">
      {/* Background */}
      <AnimatePresence>
        <motion.div
          key={slide.id + '-bg'}
          className="stacking__bg"
          style={{ background: slide.overlay }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      <div className="stacking__layout">
        {/* Left — text content */}
        <div className="stacking__content">
          <AnimatePresence mode="wait">
            <motion.span
              key={slide.id + '-eyebrow'}
              className="stacking__eyebrow"
              style={{ color: slide.accent }}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {slide.category}
            </motion.span>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <div key={slide.id + '-heading'}>
              <AnimatedHeading text={slide.heading} accent={slide.accent} />
            </div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={slide.id + '-body'}
              className="stacking__body"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {slide.body}
            </motion.p>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id + '-stat'}
              className="stacking__stat"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="stacking__stat-num" style={{ color: slide.accent }}>{slide.stat}</span>
              <span className="stacking__stat-label">{slide.statLabel}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right — stacking images */}
        <div className="stacking__images">
          {SLIDES.map((s, i) => (
            <motion.div
              key={s.id}
              className="stacking__image-card"
              initial={false}
              animate={{
                clipPath: i === activeIndex
                  ? 'inset(0% 0% 0% 0% round 20px)'
                  : i < activeIndex
                  ? 'inset(0% 0% 0% 0% round 20px)'
                  : 'inset(0% 0% 100% 0% round 20px)',
                zIndex: i === activeIndex ? 10 : i < activeIndex ? i : 0,
              }}
              transition={{
                clipPath: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
              }}
              style={{}}
            >
              <img src={s.img} alt={s.category} className="stacking__image-photo" loading="lazy" />
              <div className="stacking__image-overlay" style={{ background: s.overlay }} />
              <div className="stacking__image-noise" />
              <SlideScene shape={s.shape} accent={s.accent} />

              {/* Active badge */}
              <motion.div
                className="stacking__image-badge"
                style={{ borderColor: s.accent + '40', color: s.accent }}
                animate={{ opacity: i === activeIndex ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {s.category}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom category nav — Pacific Partners style */}
      <div className="stacking__nav">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            className={`stacking__nav-item ${i === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
            style={{ '--accent': s.accent } as React.CSSProperties}
          >
            <motion.div
              className="stacking__nav-bar"
              animate={{ scaleX: i === activeIndex ? 1 : 0, background: s.accent }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <span>{s.category}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
