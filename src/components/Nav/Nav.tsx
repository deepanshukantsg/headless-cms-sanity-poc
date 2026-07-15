import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import './Nav.css'

const LINKS = ['Platform', 'Solutions', 'Technology', 'Company']

export function Nav() {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1])
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <motion.header className="nav">
      <motion.div className="nav__bg" style={{ opacity: bgOpacity }} />
      <div className="nav__inner">
        <Link to="/" className="nav__logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="6" fill="#6366f1" />
            <path d="M8 20L14 8L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 16H18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span>Veridian</span>
        </Link>

        <nav className="nav__links">
          {LINKS.map((link) => (
            <a key={link} href="#" className="nav__link">{link}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#" className="nav__cta" data-magnetic>Contact sales</a>
          <button
            className={`nav__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          className="nav__mobile"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
        >
          {LINKS.map((link) => (
            <a key={link} href="#" className="nav__mobile-link">{link}</a>
          ))}
          <a href="#" className="nav__mobile-cta">Contact sales</a>
        </motion.div>
      )}
    </motion.header>
  )
}
