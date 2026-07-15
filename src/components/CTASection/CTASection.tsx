import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './CTASection.css'

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <section ref={ref} className="cta-section">
      <motion.div
        className="cta-section__glow"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="cta-section__inner"
        initial={{ opacity: 0, y: 32 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="cta-section__eyebrow">Get started</span>
        <h2 className="cta-section__heading">
          Ready to deploy?
        </h2>
        <p className="cta-section__body">
          From API key to first verification in under 15 minutes. No enterprise contract required to start.
        </p>
        <div className="cta-section__actions">
          <a href="#" className="btn btn--primary" data-magnetic>Request a demo</a>
          <a href="#" className="btn btn--ghost">Read the docs</a>
        </div>
      </motion.div>
    </section>
  )
}
