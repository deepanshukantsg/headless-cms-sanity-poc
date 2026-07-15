import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './LivingUICards.css'

function LivenessCard({ triggered }: { triggered: boolean }) {
  const [status, setStatus] = useState<'checking' | 'live' | 'spoof'>('checking')

  useEffect(() => {
    if (!triggered) return
    setStatus('checking')
    const t = setTimeout(() => setStatus('live'), 1400)
    return () => clearTimeout(t)
  }, [triggered])

  return (
    <div className="ui-card">
      <div className="ui-card__header">
        <span className="ui-card__label">Liveness Check</span>
        <span className={`ui-card__badge ${status}`}>
          {status === 'checking' ? '● Scanning' : status === 'live' ? '✓ Live' : '✕ Spoof'}
        </span>
      </div>
      <div className="liveness__face">
        <motion.div
          className="liveness__ring"
          animate={triggered ? {
            scale: [1, 1.08, 1, 1.05, 1],
            borderColor: status === 'live' ? '#10b981' : status === 'spoof' ? '#ef4444' : '#6366f1',
          } : {}}
          transition={{ duration: 1.5, repeat: status === 'checking' ? Infinity : 0, ease: 'easeInOut' }}
        />
        <div className="liveness__face-placeholder" />
      </div>
      <div className="liveness__metrics">
        {['Depth map', 'Texture', 'Reflection'].map((m, i) => (
          <div key={m} className="metric-row">
            <span className="metric-name">{m}</span>
            <motion.div
              className="metric-bar-wrap"
              initial={{ width: '0%' }}
              animate={triggered ? { width: ['0%', '100%'] } : {}}
              transition={{ delay: 0.3 + i * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="metric-bar" style={{ background: '#6366f1', width: '100%' }} />
            </motion.div>
            <motion.span
              className="metric-val"
              initial={{ opacity: 0 }}
              animate={triggered ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 + i * 0.2 }}
            >
              {['98%', '100%', '96%'][i]}
            </motion.span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RiskScoreCard({ triggered }: { triggered: boolean }) {
  const [score, setScore] = useState(0)

  useEffect(() => {
    if (!triggered) return
    let start = 0
    const target = 97
    const step = () => {
      start += 3
      if (start >= target) { setScore(target); return }
      setScore(start)
      requestAnimationFrame(step)
    }
    const t = setTimeout(() => requestAnimationFrame(step), 400)
    return () => clearTimeout(t)
  }, [triggered])

  return (
    <div className="ui-card">
      <div className="ui-card__header">
        <span className="ui-card__label">Confidence Score</span>
        <span className="ui-card__badge live">High</span>
      </div>
      <div className="score__display">
        <motion.span
          className="score__number"
          animate={triggered ? { opacity: 1 } : { opacity: 0.3 }}
        >
          {score}
          <span className="score__unit">%</span>
        </motion.span>
        <div className="score__arc-wrap">
          <svg viewBox="0 0 120 80" className="score__arc">
            <path d="M10 70 A 55 55 0 0 1 110 70" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
            <motion.path
              d="M10 70 A 55 55 0 0 1 110 70"
              fill="none"
              stroke="#10b981"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="173"
              animate={triggered ? { strokeDashoffset: 173 - (score / 100) * 173 } : { strokeDashoffset: 173 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>
      </div>
      <div className="score__breakdown">
        {[
          { label: 'Biometric match', val: '99%', color: '#10b981' },
          { label: 'Fraud signal', val: 'None', color: '#10b981' },
          { label: 'Document valid', val: '✓', color: '#10b981' },
        ].map((item) => (
          <motion.div
            key={item.label}
            className="breakdown-row"
            initial={{ opacity: 0, x: -8 }}
            animate={triggered ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            <span className="breakdown-label">{item.label}</span>
            <span className="breakdown-val" style={{ color: item.color }}>{item.val}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function AgeCard({ triggered }: { triggered: boolean }) {
  const [age, setAge] = useState(18)

  useEffect(() => {
    if (!triggered) return
    let v = 18
    const target = 34
    const step = () => {
      v += 1
      if (v >= target) { setAge(target); return }
      setAge(v)
      setTimeout(() => requestAnimationFrame(step), 40)
    }
    const t = setTimeout(() => requestAnimationFrame(step), 600)
    return () => clearTimeout(t)
  }, [triggered])

  return (
    <div className="ui-card">
      <div className="ui-card__header">
        <span className="ui-card__label">Age Estimation</span>
        <span className="ui-card__badge live">✓ Verified 18+</span>
      </div>
      <div className="age__display">
        <motion.div
          className="age__number"
          animate={triggered ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 0.9 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {age}
          <span className="age__unit">yrs</span>
        </motion.div>
        <div className="age__range">
          <span className="age__range-label">Estimated range</span>
          <div className="age__slider-wrap">
            <div className="age__slider-track">
              <motion.div
                className="age__slider-fill"
                initial={{ width: '5%', left: '10%' }}
                animate={triggered ? { width: '25%', left: '37%' } : {}}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="age__ticks">
              {[18, 25, 30, 35, 40, 50].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <span className="age__mae">MAE ±2.1 years</span>
        </div>
      </div>
    </div>
  )
}

function MatchCard({ triggered }: { triggered: boolean }) {
  const [match, setMatch] = useState(0)

  useEffect(() => {
    if (!triggered) return
    let v = 0
    const target = 99.4
    const step = () => {
      v += 2.5
      if (v >= target) { setMatch(target); return }
      setMatch(Math.round(v * 10) / 10)
      setTimeout(() => requestAnimationFrame(step), 30)
    }
    const t = setTimeout(() => requestAnimationFrame(step), 200)
    return () => clearTimeout(t)
  }, [triggered])

  return (
    <div className="ui-card">
      <div className="ui-card__header">
        <span className="ui-card__label">Face Match</span>
        <span className="ui-card__badge live">✓ Match</span>
      </div>
      <div className="match__faces">
        <div className="match__face-box">
          <div className="face-placeholder probe" />
          <span>Probe</span>
        </div>
        <div className="match__connector">
          <motion.svg width="48" height="24" viewBox="0 0 48 24">
            <motion.line
              x1="0" y1="12" x2="48" y2="12"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="4 3"
              initial={{ pathLength: 0 }}
              animate={triggered ? { pathLength: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
            />
          </motion.svg>
          <motion.span
            className="match__score"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={triggered ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {match}%
          </motion.span>
        </div>
        <div className="match__face-box">
          <div className="face-placeholder gallery" />
          <span>Gallery</span>
        </div>
      </div>
      <div className="match__meta">
        <span>Search time</span>
        <motion.span
          className="match__latency"
          initial={{ opacity: 0 }}
          animate={triggered ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
        >
          47ms
        </motion.span>
      </div>
    </div>
  )
}

const CARD_TITLES = [
  'Liveness assurance in real time.',
  'Confidence you can act on.',
  'Age-gate without a document.',
  'One-to-many at scale.',
]

export function LivingUICards() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const cardRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]
  const cardInViews = cardRefs.map((ref) => useInView(ref, { once: true, amount: 0.5 }))

  return (
    <section ref={sectionRef} className="living-cards">
      <div className="living-cards__header">
        <motion.span
          className="living-cards__eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Product
        </motion.span>
        <motion.h2
          className="living-cards__heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          See it running.
        </motion.h2>
        <motion.p
          className="living-cards__sub"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Every capability, live in production. No demos that differ from the real thing.
        </motion.p>
      </div>

      <div className="living-cards__grid">
        {[LivenessCard, RiskScoreCard, AgeCard, MatchCard].map((Card, i) => (
          <motion.div
            key={i}
            ref={cardRefs[i]}
            className="living-cards__item"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="living-cards__item-title">{CARD_TITLES[i]}</p>
            <Card triggered={cardInViews[i]} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
