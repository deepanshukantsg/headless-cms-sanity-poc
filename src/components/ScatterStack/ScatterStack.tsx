import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import './ScatterStack.css'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  {
    label: 'Liveness Detection',
    sub: '80ms · 99.97% accuracy',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=640&h=440&q=80&auto=format&fit=crop',
    accent: '#818cf8',
    from: { x: '-38vw', y: '-26vh', rotation: -13, scale: 0.9 },
    to:   { x: 6, y: 20, rotation: -4 },
    zIndex: 1,
  },
  {
    label: 'Deepfake Analysis',
    sub: 'Neural forensics · real-time',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=640&h=440&q=80&auto=format&fit=crop',
    accent: '#e879f9',
    from: { x: '36vw', y: '-28vh', rotation: 12, scale: 0.88 },
    to:   { x: -4, y: 14, rotation: 3 },
    zIndex: 2,
  },
  {
    label: 'Age Estimation',
    sub: '±2.1yr MAE · single frame',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=640&h=440&q=80&auto=format&fit=crop',
    accent: '#38bdf8',
    from: { x: '-44vw', y: '14vh', rotation: -9, scale: 0.92 },
    to:   { x: 5, y: 9, rotation: -2 },
    zIndex: 3,
  },
  {
    label: 'Face Matching',
    sub: '1:N search · <100ms P99',
    img: 'https://images.unsplash.com/photo-1530785602389-07594bae8b68?w=640&h=440&q=80&auto=format&fit=crop',
    accent: '#34d399',
    from: { x: '38vw', y: '20vh', rotation: 16, scale: 0.87 },
    to:   { x: -3, y: 5, rotation: 2 },
    zIndex: 4,
  },
  {
    label: 'Document Verify',
    sub: 'ID + selfie match · 195 countries',
    img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=640&h=440&q=80&auto=format&fit=crop',
    accent: '#fbbf24',
    from: { x: '-14vw', y: '30vh', rotation: -6, scale: 0.91 },
    to:   { x: 2, y: 0, rotation: -1 },
    zIndex: 5,
  },
  {
    label: 'Risk Intelligence',
    sub: 'Fraud graph · explainable score',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=440&q=80&auto=format&fit=crop',
    accent: '#a5b4fc',
    from: { x: '22vw', y: '-12vh', rotation: 8, scale: 0.93 },
    to:   { x: 0, y: 0, rotation: 0 },
    zIndex: 6,
  },
]

export function ScatterStack() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const labelRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Set initial scattered positions before scroll starts
      CARDS.forEach((card, i) => {
        gsap.set(cardRefs.current[i], {
          x: card.from.x,
          y: card.from.y,
          rotation: card.from.rotation,
          scale: card.from.scale,
          zIndex: card.zIndex,
        })
      })

      // Hide label initially
      gsap.set(labelRef.current, { opacity: 0, y: 20 })
      gsap.set(headingRef.current, { opacity: 0, y: 32 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=350%',
          pin: true,
          scrub: 1.5,
          anticipatePin: 1,
        },
      })

      // Phase 1 (0 → 0.75): all cards converge to stack
      // Bottom cards arrive slightly later — top card leads
      CARDS.forEach((card, i) => {
        const delay = (CARDS.length - 1 - i) * 0.04  // top card (i=5) leads, bottom (i=0) trails
        tl.to(
          cardRefs.current[i],
          {
            x: card.to.x,
            y: card.to.y,
            rotation: card.to.rotation,
            scale: 1,
            ease: 'power3.inOut',
            duration: 0.65,
          },
          delay
        )
      })

      // Phase 2 (0.75 → 1): label + heading fade in once stacked
      tl.to(headingRef.current, {
        opacity: 1, y: 0,
        ease: 'power3.out', duration: 0.25,
      }, 0.72)

      tl.to(labelRef.current, {
        opacity: 1, y: 0,
        ease: 'power3.out', duration: 0.2,
      }, 0.8)
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="scatter-stack">
      <div className="scatter-stack__inner">

        {/* Heading — fades in once cards are stacked */}
        <div ref={headingRef} className="scatter-stack__heading">
          Six capabilities.<br />One integration.
        </div>

        {CARDS.map((card, i) => (
          <div
            key={card.label}
            ref={(el) => { cardRefs.current[i] = el }}
            className="scatter-card"
            style={{ '--accent': card.accent } as React.CSSProperties}
          >
            <img src={card.img} alt={card.label} className="scatter-card__img" loading="lazy" />
            <div className="scatter-card__overlay" />
            <div className="scatter-card__noise" />
            <div className="scatter-card__content">
              <span className="scatter-card__label">{card.label}</span>
              <span className="scatter-card__sub">{card.sub}</span>
            </div>
            <div className="scatter-card__corner" style={{ background: card.accent }} />
          </div>
        ))}

        {/* Label below stack */}
        <div ref={labelRef} className="scatter-stack__label">
          <span>Full platform</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

      </div>
    </section>
  )
}
