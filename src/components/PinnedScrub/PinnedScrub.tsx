import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import './PinnedScrub.css'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { label: 'Collect', description: 'Raw signals captured at scale.' },
  { label: 'Process', description: 'Noise stripped, patterns surface.' },
  { label: 'Analyse', description: 'Models detect what humans miss.' },
  { label: 'Deploy', description: 'Real-time decisions, zero latency.' },
]

export function PinnedScrub() {
  const containerRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement[]>([])

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })

      // Box grows as scroll progresses
      tl.fromTo(
        boxRef.current,
        { scale: 0.3, borderRadius: '50%', opacity: 0.4 },
        { scale: 1, borderRadius: '8px', opacity: 1, ease: 'none' }
      )

      // Steps fade in sequentially as box grows
      labelsRef.current.forEach((el, i) => {
        tl.fromTo(
          el,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, ease: 'none', duration: 0.25 },
          i * 0.25
        )
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="pinned-scrub">
      <div className="pinned-scrub__inner">
        <div ref={boxRef} className="pinned-scrub__box" />
        <div className="pinned-scrub__steps">
          {STEPS.map((step, i) => (
            <div
              key={step.label}
              ref={(el) => { if (el) labelsRef.current[i] = el }}
              className="pinned-scrub__step"
            >
              <span className="step-label">{step.label}</span>
              <p className="step-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
