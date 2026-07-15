import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    quote: 'We went from a 12-step identity flow to three. Conversion on onboarding jumped 34% in the first 90 days. The liveness check is genuinely invisible to legitimate users.',
    name: 'Mia Thornton',
    role: 'VP of Product',
    company: 'Clearpath Finance',
    flag: '🇬🇧',
    country: 'United Kingdom',
  },
  {
    quote: "Deepfake detection is something we evaluated from five vendors. Veridian was the only one that kept up with new generative models between releases. The recall rate isn't a marketing figure.",
    name: 'Ravi Subramaniam',
    role: 'Head of Trust & Safety',
    company: 'Sora Exchange',
    flag: '🇮🇳',
    country: 'India',
  },
  {
    quote: "Age estimation that doesn't require a document upload changed our conversion completely for European markets. Compliance team approved it in two weeks. Unheard of for biometric tooling.",
    name: 'Lucas Ferreira',
    role: 'CTO',
    company: 'Volta Games',
    flag: '🇧🇷',
    country: 'Brazil',
  },
]

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [active, setActive] = useState(0)

  return (
    <section ref={sectionRef} className="testimonials">
      <div className="testimonials__inner">
        <motion.span
          className="testimonials__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Customer stories
        </motion.span>

        <motion.h2
          className="testimonials__heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Teams that moved first.
        </motion.h2>

        <motion.div
          className="testimonials__card-wrap"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              className="testimonials__card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="testimonials__quote">"{TESTIMONIALS[active].quote}"</p>
              <footer className="testimonials__author">
                <span className="author__flag">{TESTIMONIALS[active].flag}</span>
                <div>
                  <span className="author__name">{TESTIMONIALS[active].name}</span>
                  <span className="author__role">
                    {TESTIMONIALS[active].role}, {TESTIMONIALS[active].company}
                  </span>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="testimonials__nav">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>

        <div className="testimonials__people">
          {TESTIMONIALS.map((t, i) => (
            <motion.button
              key={i}
              className={`person-card ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="person-card__flag">{t.flag}</span>
              <div>
                <span className="person-card__name">{t.name}</span>
                <span className="person-card__co">{t.company} · {t.country}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
