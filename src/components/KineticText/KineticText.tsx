import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import './KineticText.css'

gsap.registerPlugin(ScrollTrigger)

// Each strip: text, start x%, end x%, color or image-clip
const STRIPS = [
  {
    id: 's0',
    text: 'IDENTITY  ·  ASSURANCE  ·  INTELLIGENCE  ·  VERIFIED',
    fromX: '28%',
    toX: '-72%',
    color: 'rgba(245,240,232,0.18)',
    size: 'lg',
    imgClip: false,
  },
  {
    id: 's1',
    text: 'BUILT FOR WHAT\'S REAL',
    fromX: '-55%',
    toX: '45%',
    color: '#f4b942',
    size: 'xl',
    imgClip: false,
  },
  {
    id: 's2',
    // Image visible through letterforms — the "mind-bending" strip
    text: 'FACE  ·  TRUSTED  ·  CERTAIN',
    fromX: '60%',
    toX: '-80%',
    color: 'transparent',
    size: 'xl',
    imgClip: true,
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1600&h=900&q=90&auto=format&fit=crop',
  },
  {
    id: 's3',
    text: '99.97%  ACCURACY  ·  <100ms  LATENCY  ·  2B+  VERIFICATIONS',
    fromX: '-40%',
    toX: '60%',
    color: 'rgba(245,240,232,0.22)',
    size: 'md',
    imgClip: false,
  },
  {
    id: 's4',
    text: 'NOT REPLAYED  ·  NOT FAKED  ·  NOT SPOOFED',
    fromX: '45%',
    toX: '-55%',
    color: '#e05a3b',
    size: 'lg',
    imgClip: false,
  },
  {
    id: 's5',
    text: 'THE TRUTH  ·  IN EVERY FRAME',
    fromX: '-65%',
    toX: '35%',
    color: 'rgba(245,240,232,0.12)',
    size: 'xl',
    imgClip: false,
  },
]

export function KineticText() {
  const containerRef = useRef<HTMLDivElement>(null)
  const stripRefs = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 1.4,
          anticipatePin: 1,
        },
      })

      STRIPS.forEach((strip, i) => {
        const el = stripRefs.current[i]
        if (!el) return

        tl.fromTo(
          el,
          { x: strip.fromX },
          { x: strip.toX, ease: 'none', duration: 1 },
          0
        )
      })
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="kinetic">
      {/* Faint background image — adds depth behind text */}
      <div className="kinetic__bg" />

      {/* Viewport vignette — fades text at edges so strips "emerge & disappear" */}
      <div className="kinetic__vignette" />

      <div className="kinetic__stage">
        {STRIPS.map((strip, i) => (
          <div
            key={strip.id}
            ref={(el) => { stripRefs.current[i] = el }}
            className={`kinetic-strip kinetic-strip--${strip.size}`}
            style={
              strip.imgClip
                ? {
                    backgroundImage: `url(${strip.img})`,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                  }
                : { color: strip.color }
            }
          >
            {strip.text}
          </div>
        ))}
      </div>

      {/* Section label overlay */}
      <div className="kinetic__label">
        <span>Scroll</span>
        <div className="kinetic__label-line" />
      </div>
    </section>
  )
}
