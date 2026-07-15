import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import './ShrinkReveal.css'

gsap.registerPlugin(ScrollTrigger)

export function ShrinkReveal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef    = useRef<HTMLDivElement>(null)
  const imgTextRef  = useRef<HTMLDivElement>(null)
  const revealRef   = useRef<HTMLDivElement>(null)
  const line1Ref    = useRef<HTMLSpanElement>(null)
  const line2Ref    = useRef<HTMLSpanElement>(null)
  const line3Ref    = useRef<HTMLSpanElement>(null)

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

      // Phase 1 (0 → 0.45): heading lines exit upward, one by one
      tl.to(line1Ref.current, { y: '-110%', opacity: 0, ease: 'power2.in', duration: 0.18 }, 0)
      tl.to(line2Ref.current, { y: '-110%', opacity: 0, ease: 'power2.in', duration: 0.18 }, 0.07)
      tl.to(line3Ref.current, { y: '-110%', opacity: 0, ease: 'power2.in', duration: 0.18 }, 0.14)

      // Phase 1 (0 → 0.55): sub-copy + eyebrow fade out
      tl.to(['.shrink__eyebrow', '.shrink__body', '.shrink__cta'], {
        opacity: 0, y: -16, stagger: 0.05, ease: 'power1.in', duration: 0.2,
      }, 0)

      // Phase 2 (0.2 → 1): clip-path inset shrinks from all 4 sides equally
      // avoids transform-origin issues entirely — clipPath is GPU composited
      tl.to(imageRef.current, {
        clipPath: 'inset(32% 18% round 24px)',
        ease: 'power2.inOut',
        duration: 0.8,
      }, 0.2)

      // Phase 3 (0.5 → 1): reveal card rises from below
      tl.fromTo(
        revealRef.current,
        { y: '80px', opacity: 0 },
        { y: '0px', opacity: 1, ease: 'power3.out', duration: 0.5 },
        0.45
      )

      // Reveal inner lines stagger in
      tl.fromTo(
        '.reveal-line',
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.06, ease: 'power3.out', duration: 0.4 },
        0.52
      )
    },
    { scope: containerRef }
  )

  return (
    <section ref={containerRef} className="shrink-reveal">

      {/* Full-bleed image — shrinks to corner */}
      <div ref={imageRef} className="shrink-reveal__image">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&h=900&q=80&auto=format&fit=crop"
          alt=""
          className="shrink-reveal__photo"
          loading="lazy"
        />
        <div className="shrink-reveal__image-bg" />
        <div className="shrink-reveal__image-grid" />

        <div ref={imgTextRef} className="shrink-reveal__image-content">
          <span className="shrink__eyebrow">Solutions</span>

          <h2 className="shrink__heading">
            <span className="shrink__line-wrap">
              <span ref={line1Ref} className="shrink__line">Identity</span>
            </span>
            <span className="shrink__line-wrap">
              <span ref={line2Ref} className="shrink__line">infrastructure</span>
            </span>
            <span className="shrink__line-wrap">
              <span ref={line3Ref} className="shrink__line">for every industry.</span>
            </span>
          </h2>

          <p className="shrink__body">
            From fintech and gaming to healthcare and government — one API, every use case, production-ready in minutes.
          </p>

          <a href="#" className="shrink__cta" data-magnetic>
            Explore solutions
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* Rising reveal — the "next section coming from below" */}
      <div ref={revealRef} className="shrink-reveal__below">
        <div className="reveal-card">
          <div className="reveal-card__left">
            <div className="reveal-line-wrap">
              <span className="reveal-line reveal-card__label">Get started today</span>
            </div>
            <div className="reveal-line-wrap">
              <h3 className="reveal-line reveal-card__heading">
                From API key to first<br />verification in 15 minutes.
              </h3>
            </div>
            <div className="reveal-line-wrap">
              <p className="reveal-line reveal-card__body">
                No enterprise contract required. Full-featured sandbox. Docs written for engineers, not procurement.
              </p>
            </div>
            <div className="reveal-card__actions reveal-line">
              <a href="#" className="btn-primary" data-magnetic>Request access</a>
              <a href="#" className="btn-ghost">Read the docs →</a>
            </div>
          </div>

          <div className="reveal-card__right">
            {[
              { label: 'Avg integration time', value: '2.5 days' },
              { label: 'API uptime SLA', value: '99.99%' },
              { label: 'Supported languages', value: '60+' },
            ].map((item) => (
              <div key={item.label} className="reveal-stat reveal-line">
                <span className="reveal-stat__val">{item.value}</span>
                <span className="reveal-stat__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}
