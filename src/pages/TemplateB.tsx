import { motion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Template.css'

const stagger: { container: Variants; item: Variants } = {
  container: { animate: { transition: { staggerChildren: 0.1 } } },
  item: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  },
}

export default function TemplateB() {
  return (
    <div className="template template--b">
      <section className="hero hero--b">
        <motion.div
          className="hero__content"
          variants={stagger.container}
          initial="initial"
          animate="animate"
        >
          <motion.span className="hero__eyebrow" variants={stagger.item}>
            Platform Overview
          </motion.span>
          <motion.h1 className="hero__heading" variants={stagger.item}>
            Built for production.
          </motion.h1>
          <motion.p className="hero__body" variants={stagger.item}>
            Designed from day one for high-throughput, regulated environments.
          </motion.p>
          <motion.div variants={stagger.item}>
            <Link to="/" className="btn btn--primary" data-magnetic>
              Back to home
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="spacer" />
    </div>
  )
}
