import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Stats.css'

const STATS = [
  { value: '2B+', label: 'Verifications processed', detail: 'across production deployments' },
  { value: '99.97%', label: 'Detection accuracy', detail: 'on the NIST FRVT benchmark' },
  { value: '<100ms', label: 'P99 latency', detail: 'at 10,000 req/s sustained' },
  { value: '195', label: 'Countries supported', detail: 'compliant document handling' },
]

const LOGOS = ['Sentinel', 'CoreID', 'TrustNet', 'Axion', 'Proveris', 'Lumis']

export function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 })

  return (
    <section ref={sectionRef} className="stats">
      <div className="stats__inner">
        <motion.span
          className="stats__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          By the numbers
        </motion.span>

        <div className="stats__grid">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="stat-card__value">{stat.value}</span>
              <span className="stat-card__label">{stat.label}</span>
              <span className="stat-card__detail">{stat.detail}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="stats__logos"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="stats__logos-label">Trusted by teams at</span>
          <div className="stats__logos-row">
            {LOGOS.map((logo) => (
              <span key={logo} className="logo-pill">{logo}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
