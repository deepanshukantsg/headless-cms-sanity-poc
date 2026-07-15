import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import { fetchCaseStudies, urlFor, type SanityCaseStudy } from "../../lib/sanityClient";
import "./HorizontalCarousel.css";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: undefined });

  const [sanityCases, setSanityCases] = useState<SanityCaseStudy[]>([]);

  useEffect(() => {
    fetchCaseStudies().then(setSanityCases);
  }, []);

  const DEFAULT_CARDS = useMemo(
    () => [
      {
        id: "fintech",
        num: "01",
        category: "FinTech",
        metric: "4.2M",
        metricLabel: "fraud attempts blocked / month",
        headline:
          "How Apex Bank eliminated synthetic identity fraud at onboarding.",
        body: "Deployed Veridian liveness + age stack across 14 markets. KYC time dropped from 8 minutes to 38 seconds.",
        img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=900&q=80&auto=format&fit=crop",
        accent: "#f4b942",
        overlay: "rgba(30,20,5,0.7)",
      },
      {
        id: "gaming",
        num: "02",
        category: "Gaming",
        metric: "99.1%",
        metricLabel: "bot detection rate",
        headline:
          "ArenaX scales to 60M concurrent players without a single account takeover.",
        body: "Continuous face-match authentication runs at 30fps on-device. Players never notice. Fraudsters always do.",
        img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=900&q=80&auto=format&fit=crop",
        accent: "#e05a3b",
        overlay: "rgba(35,10,5,0.72)",
      },
      {
        id: "government",
        num: "03",
        category: "Government",
        metric: "195",
        metricLabel: "countries served",
        headline:
          "A G7 passport agency processes 2 billion verifications a year. Zero downtime.",
        body: "Air-gapped deployment, fully on-prem. No biometric data leaves sovereign infrastructure.",
        img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&h=900&q=80&auto=format&fit=crop",
        accent: "#c4b99a",
        overlay: "rgba(20,18,12,0.72)",
      },
      {
        id: "healthcare",
        num: "04",
        category: "Healthcare",
        metric: "38s",
        metricLabel: "avg patient verification",
        headline:
          "MediCore reduces prescription fraud by 91% without adding a single form.",
        body: "Passive liveness check at login. HIPAA compliant. Integrated in an afternoon.",
        img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&h=900&q=80&auto=format&fit=crop",
        accent: "#a8d5b5",
        overlay: "rgba(8,20,14,0.72)",
      },
      {
        id: "crypto",
        num: "05",
        category: "Web3",
        metric: "$2.4B",
        metricLabel: "assets protected",
        headline:
          "Chainvault replaces seed phrase recovery with biometric re-auth.",
        body: "Face-match unlocks cold wallet recovery. No KYC database stored. Fully self-custodied.",
        img: "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=1200&h=900&q=80&auto=format&fit=crop",
        accent: "#f4b942",
        overlay: "rgba(10,8,2,0.75)",
      },
      {
        id: "telecom",
        num: "06",
        category: "Telecom",
        metric: "82ms",
        metricLabel: "P99 verification latency",
        headline:
          "TelOne verifies 11M SIM swaps per day across edge nodes in 60 countries.",
        body: "Veridian edge inference nodes co-located inside carrier PoPs. No cloud round-trip.",
        img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=900&q=80&auto=format&fit=crop",
        accent: "#e05a3b",
        overlay: "rgba(8,5,20,0.72)",
      },
    ],
    [],
  );

  const CARDS = useMemo(() => {
    if (!sanityCases.length) return DEFAULT_CARDS;
    return DEFAULT_CARDS.map((card, i) => {
      const match = sanityCases.find((c) => c.order === i);
      if (!match) return { ...card, link: undefined as string | undefined };
      return {
        ...card,
        category: match.category ?? card.category,
        metric: match.metric ?? card.metric,
        metricLabel: match.metricLabel ?? card.metricLabel,
        headline: match.headline ?? card.headline,
        body: match.body ?? card.body,
        accent: match.accent ?? card.accent,
        overlay: match.overlay ?? card.overlay,
        img: match.image ? urlFor(match.image).width(1200).height(900).url() : card.img,
        link: match.link,
      };
    });
  }, [DEFAULT_CARDS, sanityCases]);

  useGSAP(
    () => {
      const strip = stripRef.current;
      const container = containerRef.current;
      if (!strip || !container) return;

      // After layout: measure the overflow width
      const getOverflow = () => strip.scrollWidth - window.innerWidth;

      const ctx = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${getOverflow()}`,
        pin: true,
        scrub: 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(strip, { x: -getOverflow() * self.progress });
        },
      });

      return () => ctx.kill();
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="hcarousel">
      {/* Section header — stays fixed on left while cards scroll */}
      <div className="hcarousel__header">
        <span className="hcarousel__eyebrow">Case studies</span>
        <h2 className="hcarousel__heading">
          Trusted by
          <br />
          the world's
          <br />
          most demanding
          <br />
          platforms.
        </h2>
        <p className="hcarousel__sub">Scroll to explore</p>
        <svg
          className="hcarousel__arrow"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M5 12H19M19 12L13 6M19 12L13 18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Scrolling strip */}
      <div className="hcarousel__track">
        <div ref={stripRef} className="hcarousel__strip">
          {CARDS.map((card) => (
            <article key={card.id} className="hcard">
              <img
                src={card.img}
                alt={card.category}
                className="hcard__img"
                loading="lazy"
              />
              <div
                className="hcard__overlay"
                style={{ background: card.overlay }}
              />
              <div className="hcard__noise" />

              <div className="hcard__body">
                <div className="hcard__top">
                  <span className="hcard__num">{card.num}</span>
                  <span
                    className="hcard__category"
                    style={{
                      color: card.accent,
                      borderColor: card.accent + "40",
                    }}
                  >
                    {card.category}
                  </span>
                </div>

                <div className="hcard__metric">
                  <span
                    className="hcard__metric-val"
                    style={{ color: card.accent }}
                  >
                    {card.metric}
                  </span>
                  <span className="hcard__metric-label">
                    {card.metricLabel}
                  </span>
                </div>

                <h3 className="hcard__headline">{card.headline}</h3>
                <p className="hcard__copy">{card.body}</p>
                {card.link && (
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noreferrer"
                    className="hcard__link"
                    style={{ color: card.accent }}
                  >
                    Learn more →
                  </a>
                )}
              </div>

              {/* Accent corner line */}
              <motion.div
                className="hcard__line"
                style={{ background: card.accent }}
                whileInView={{ scaleX: 1 }}
                initial={{ scaleX: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
