import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import './MagneticCursor.css'

type CursorState = 'default' | 'text' | 'heading' | 'magnetic' | 'hidden'

const TEXT_TAGS = new Set(['P', 'SPAN', 'LI', 'BLOCKQUOTE', 'TD', 'TH'])
const HEADING_TAGS = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6'])
const INTERACTIVE_TAGS = new Set(['A', 'BUTTON'])

function getState(el: Element | null): CursorState {
  if (!el) return 'default'

  // Spline iframe — hide cursor (iframe swallows events)
  if (el.closest('.hero-swap__spline') || el.tagName === 'IFRAME') return 'hidden'

  // Walk up DOM to find relevant context
  let node: Element | null = el
  while (node) {
    if (node.hasAttribute('data-magnetic') || INTERACTIVE_TAGS.has(node.tagName)) return 'magnetic'
    if (HEADING_TAGS.has(node.tagName)) return 'heading'
    if (TEXT_TAGS.has(node.tagName)) return 'text'
    node = node.parentElement
  }

  return 'default'
}

export function MagneticCursor() {
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const [cursorState, setCursorState] = useState<CursorState>('default')
  const stateRef = useRef<CursorState>('default')

  // Dot — fast, no lag
  const dotX = useSpring(mouseX, { damping: 50, stiffness: 900, mass: 0.1 })
  const dotY = useSpring(mouseY, { damping: 50, stiffness: 900, mass: 0.1 })

  // Ring — elastic, trails behind
  const ringX = useSpring(mouseX, { damping: 28, stiffness: 220, mass: 0.6 })
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 220, mass: 0.6 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)

      const el = document.elementFromPoint(e.clientX, e.clientY)
      const next = getState(el)
      if (next !== stateRef.current) {
        stateRef.current = next
        setCursorState(next)
      }
    }

    // When mouse leaves window entirely
    const onLeave = () => setCursorState('hidden')
    const onEnter = () => setCursorState('default')

    // Spline iframe: hide on enter, restore on leave
    const onSplineEnter = () => { stateRef.current = 'hidden'; setCursorState('hidden') }
    const onSplineLeave = () => { stateRef.current = 'default'; setCursorState('default') }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    const splineEl = document.querySelector('.hero-swap__spline')
    splineEl?.addEventListener('mouseenter', onSplineEnter)
    splineEl?.addEventListener('mouseleave', onSplineLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      splineEl?.removeEventListener('mouseenter', onSplineEnter)
      splineEl?.removeEventListener('mouseleave', onSplineLeave)
    }
  }, [mouseX, mouseY])

  const isHidden = cursorState === 'hidden'
  const isMagnetic = cursorState === 'magnetic'
  const isHeading = cursorState === 'heading'
  const isText = cursorState === 'text'

  // Ring size based on state
  const ringSize = isMagnetic ? 64 : isHeading ? 72 : isText ? 44 : 36

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        className="cur-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: isHidden ? 0 : 1,
          backgroundColor: isMagnetic ? 'rgba(244,185,66,0.1)' : 'transparent',
          borderColor: isMagnetic
            ? 'rgba(244,185,66,0.9)'
            : isHeading
            ? 'rgba(244,185,66,0.7)'
            : isText
            ? 'rgba(245,240,232,0.5)'
            : 'rgba(245,240,232,0.35)',
          borderWidth: isMagnetic ? 2 : 1.5,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Label inside ring for heading state */}
        {isHeading && (
          <motion.span
            className="cur-ring__label"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
          >
            read
          </motion.span>
        )}
      </motion.div>

      {/* Fast dot */}
      <motion.div
        className="cur-dot"
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: isMagnetic ? 0 : isHeading ? 0 : 1,
          opacity: isHidden ? 0 : 1,
          backgroundColor: isMagnetic || isHeading ? '#f4b942' : '#f5f0e8',
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Underline bar — appears below cursor on text hover */}
      {isText && (
        <motion.div
          className="cur-underline"
          style={{ x: dotX, y: dotY }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          exit={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </>
  )
}
