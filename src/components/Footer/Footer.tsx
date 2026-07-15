import './Footer.css'

const COLS = [
  {
    heading: 'Platform',
    links: ['Liveness Detection', 'Deepfake Analysis', 'Age Estimation', 'Face Matching', 'API Reference'],
  },
  {
    heading: 'Solutions',
    links: ['Financial Services', 'Gaming & Social', 'Healthcare', 'Government', 'Enterprise'],
  },
  {
    heading: 'Company',
    links: ['About', 'Research', 'Careers', 'Press', 'Contact'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Security', 'GDPR', 'ISO 27001'],
  },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="6" fill="#6366f1" />
              <path d="M8 20L14 8L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 16H18" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span>Veridian</span>
          </div>
          <p className="footer__tagline">AI-powered identity intelligence for the modern enterprise.</p>
          <div className="footer__badges">
            <span className="badge">SOC 2 Type II</span>
            <span className="badge">ISO 27001</span>
            <span className="badge">GDPR</span>
          </div>
        </div>

        {COLS.map((col) => (
          <div key={col.heading} className="footer__col">
            <h4 className="footer__col-heading">{col.heading}</h4>
            <ul className="footer__links">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="footer__link">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <span>© 2025 Veridian Technologies, Inc. All rights reserved.</span>
        <span>Made with Veridian API</span>
      </div>
    </footer>
  )
}
