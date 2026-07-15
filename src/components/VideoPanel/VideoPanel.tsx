import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './VideoPanel.css'

const PANELS = [
  {
    eyebrow: 'Liveness Detection',
    heading: 'It knows the difference between you and a photograph of you.',
    body: 'Sub-80ms, device-agnostic liveness detection. Works under any lighting condition. No special hardware required.',
    img: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=1000&h=640&q=80&auto=format&fit=crop',
    overlay: 'linear-gradient(135deg, rgba(30,27,75,0.7) 0%, rgba(76,29,149,0.5) 100%)',
    stat: '80ms',
    statLabel: 'detection latency',
  },
  {
    eyebrow: 'Deepfake Analysis',
    heading: 'Synthetic faces leave traces. We find them.',
    body: 'Neural forensics trained on the latest generative models. Catches GAN faces, diffusion portraits, and voice-cloned video.',
    img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&h=640&q=80&auto=format&fit=crop',
    overlay: 'linear-gradient(135deg, rgba(31,18,51,0.75) 0%, rgba(190,24,93,0.45) 100%)',
    stat: '98.4%',
    statLabel: 'recall on unseen models',
  },
  {
    eyebrow: 'Age Estimation',
    heading: 'Compliance without friction.',
    body: 'Single-frame age estimation at ±2.1 year MAE. Built for age-gating in regulated industries — no document required.',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1000&h=640&q=80&auto=format&fit=crop',
    overlay: 'linear-gradient(135deg, rgba(12,26,46,0.7) 0%, rgba(8,145,178,0.45) 100%)',
    stat: '±2.1yr',
    statLabel: 'mean absolute error',
  },
]

export function VideoPanel() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  return (
    <section ref={sectionRef} className="video-panel">
      <div className="video-panel__header">
        <motion.span
          className="video-panel__eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Technology
        </motion.span>
        <motion.h2
          className="video-panel__heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          The product, explained.
        </motion.h2>
      </div>

      <div className="video-panel__list">
        {PANELS.map((panel, i) => (
          <PanelItem key={panel.eyebrow} panel={panel} index={i} />
        ))}
      </div>
    </section>
  )
}

function PanelItem({ panel, index }: { panel: typeof PANELS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      className={`panel-item ${index % 2 === 0 ? '' : 'panel-item--reverse'}`}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="panel-item__media">
        <img src={panel.img} alt={panel.eyebrow} className="panel-item__photo" loading="lazy" />
        <div className="panel-item__media-inner" style={{ background: panel.overlay }}>
          <div className="media__noise" />
          <div className="media__scan-line" />
          <span className="media__label">{panel.eyebrow}</span>
        </div>
      </div>

      {/* Copy — always paired, never standalone */}
      <div className="panel-item__copy">
        <span className="panel-item__eyebrow">{panel.eyebrow}</span>
        <h3 className="panel-item__title">{panel.heading}</h3>
        <p className="panel-item__body">{panel.body}</p>
        <div className="panel-item__stat">
          <span className="panel-stat-num">{panel.stat}</span>
          <span className="panel-stat-label">{panel.statLabel}</span>
        </div>
        <a href="#" className="panel-item__link" data-magnetic>
          Learn more
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </motion.div>
  )
}
