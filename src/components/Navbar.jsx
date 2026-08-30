import { useEffect, useState } from 'react'

const NAV_ITEMS = [
  { href: '#features', label: 'Imkoniyatlar' },
  { href: '#workflow', label: 'Jarayon' },
  { href: '#pricing', label: 'Narxlar' },
  { href: '#faq', label: 'Savollar' },
]

const SCROLL_THRESHOLD = 12

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setMenuOpen((prev) => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`nav ${isScrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d="M12 2 4 5.5v6c0 4.7 3.2 9 8 10.5 4.8-1.5 8-5.8 8-10.5v-6L12 2Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="m8.6 12 2.3 2.4 4.5-4.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">Sentinel<b>Sec</b></span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="btn btn-ghost" href="#top">Kirish</a>
          <a className="btn btn-primary" href="#cta">Demo so'rash</a>
          <button
            className="burger"
            aria-label="Menyu"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
