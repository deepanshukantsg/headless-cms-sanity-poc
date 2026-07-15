import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import './Pipeline.css'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    id: 'capture',
    label: 'Capture',
    description: 'Biometric signal acquired at source. Frame extraction, quality scoring, and anti-spoofing pre-checks run before any model sees data.',
    icon: (active: boolean) => (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="8" width="24" height="16" rx="3" stroke={active ? '#f4b942' : '#3f3f46'} strokeWidth="2" />
        <circle cx="16" cy="16" r="4" fill={active ? '#f4b942' : '#3f3f46'} />
        <path d="M22 8V6M10 8V6" stroke={active ? '#f4b942' : '#3f3f46'} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'analyse',
    label: 'Analyse',
    description: 'Ensemble of neural models runs in parallel. Each specialised for liveness, age, depth, texture, and frequency artefacts.',
    icon: (active: boolean) => (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 26L12 18L16 22L22 12L26 16" stroke={active ? '#e05a3b' : '#3f3f46'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="16" r="2" fill={active ? '#e05a3b' : '#3f3f46'} />
      </svg>
    ),
  },
  {
    id: 'verify',
    label: 'Verify',
    description: 'Multi-layer cross-validation. Results from each model are reconciled against a fraud-pattern database updated in real time.',
    icon: (active: boolean) => (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L20 8H28V16L24 20V28H16L12 24H4V16L8 12V4H16Z" stroke={active ? '#c4b99a' : '#3f3f46'} strokeWidth="2" strokeLinejoin="round" />
        <path d="M11 16L14.5 19.5L21 13" stroke={active ? '#c4b99a' : '#3f3f46'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'decide',
    label: 'Decide',
    description: 'Deterministic output emitted in under 100ms. Pass / fail / review — with a calibrated confidence score and an explainable audit token.',
    icon: (active: boolean) => (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke={active ? '#f4b942' : '#3f3f46'} strokeWidth="2" strokeLinejoin="round" />
        <path d="M16 4V16M16 16L28 10M16 16L4 10" stroke={active ? '#f4b942' : '#3f3f46'} strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'protect',
    label: 'Protect',
    description: 'Zero-knowledge audit trail written to an immutable log. No biometric data stored. GDPR, CCPA, and ISO 27001 compliant by design.',
    icon: (active: boolean) => (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L26 8V16C26 21.5 21.5 26.5 16 28C10.5 26.5 6 21.5 6 16V8L16 4Z" stroke={active ? '#10b981' : '#3f3f46'} strokeWidth="2" strokeLinejoin="round" />
        <path d="M11 16L14.5 19.5L21 13" stroke={active ? '#10b981' : '#3f3f46'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const ACCENT_COLORS = ['#f4b942', '#e05a3b', '#c4b99a', '#f4b942', '#a8d5b5']

export function Pipeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=500%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          const step = Math.min(4, Math.floor(self.progress * 5))
          setActiveStep(step)
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="pipeline">
      <div className="pipeline__inner">
        <div className="pipeline__header">
          <span className="pipeline__eyebrow">How it works</span>
          <h2 className="pipeline__heading">
            Five steps.<br />One decision.
          </h2>
        </div>

        <div className="pipeline__track">
          {/* Connection line */}
          <div className="pipeline__line">
            <motion.div
              className="pipeline__line-fill"
              animate={{ scaleX: (activeStep + 1) / STEPS.length }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: ACCENT_COLORS[activeStep] }}
            />
          </div>

          {STEPS.map((step, i) => {
            const isActive = i <= activeStep
            const isCurrent = i === activeStep
            return (
              <motion.div
                key={step.id}
                className={`pipeline__step ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}
                animate={{ opacity: isActive ? 1 : 0.3 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  className="step__icon-wrap"
                  animate={{
                    scale: isCurrent ? 1.15 : 1,
                    borderColor: isActive ? ACCENT_COLORS[i] + '40' : 'rgba(255,255,255,0.08)',
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step.icon(isActive)}
                </motion.div>
                <span className="step__label">{step.label}</span>
              </motion.div>
            )
          })}
        </div>

        {/* Active step detail */}
        <div className="pipeline__detail">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.id}
              className="pipeline__detail-item"
              animate={{ opacity: i === activeStep ? 1 : 0, y: i === activeStep ? 0 : 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: i === 0 ? 'relative' : 'absolute', top: 0, left: 0, right: 0 }}
            >
              <span className="detail__num" style={{ color: ACCENT_COLORS[i] }}>0{i + 1}</span>
              <h3 className="detail__title">{step.label}</h3>
              <p className="detail__body">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
