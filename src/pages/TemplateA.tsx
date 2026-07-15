import { useRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { PinnedScrub } from '../components/PinnedScrub/PinnedScrub'
import { Link } from 'react-router-dom'
import './Template.css'

gsap.registerPlugin(ScrollTrigger)

const stagger: { container: Variants; item: Variants } = {
  container: { animate: { transition: { staggerChildren: 0.12 } } },
  item: {
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
}

export default function TemplateA() {
  const revealRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.reveal-card',
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: revealRef.current,
            start: 'top 80%',
          },
        }
      )
    },
    { scope: revealRef }
  )

  return (
    <div className="template">
      {/* Hero */}
      <section className="hero">
        <motion.div
          className="hero__content"
          variants={stagger.container}
          initial="initial"
          animate="animate"
        >
          <motion.span className="hero__eyebrow" variants={stagger.item}>
            Identity Intelligence
          </motion.span>
          <motion.h1 className="hero__heading" variants={stagger.item}>
            See what others miss.
          </motion.h1>
          <motion.p className="hero__body" variants={stagger.item}>
            Real-time liveness, deepfake detection, and age estimation — built for scale.
          </motion.p>
          <motion.div className="hero__actions" variants={stagger.item}>
            <Link to="/template-b" className="btn btn--primary" data-magnetic>
              See it in action
            </Link>
            <Link to="/template-b" className="btn btn--ghost">
              Learn more
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Pinned scrub spike */}
      <PinnedScrub />

      {/* Scroll reveal cards */}
      <section ref={revealRef} className="cards-section">
        <h2 className="section-heading">How it works</h2>
        <div className="cards-grid">
          {['Liveness Detection', 'Deepfake Analysis', 'Age Estimation', 'Face Matching'].map(
            (title) => (
              <div key={title} className="reveal-card" data-magnetic>
                <h3>{title}</h3>
                <p>Enterprise-grade signal processing with sub-100ms latency.</p>
              </div>
            )
          )}
        </div>
      </section>

      <div className="spacer" />
    </div>
  )
}
