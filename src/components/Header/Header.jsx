import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'
import tripnestLogo from '../../assets/images/Logo2@4x.png'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button
            type="button"
            className="header-burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="header-burger-line" />
            <span className="header-burger-line" />
            <span className="header-burger-line" />
          </button>
          <Link to="/" className="header-logo">
            <img src={tripnestLogo} alt="TripNest" className="header-logo-img" />
          </Link>
        </div>
        <nav className="header-nav" aria-label="Main">
          <div className="header-nav-links-desktop">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/search" className="nav-link">
              Browse
            </Link>
          </div>
          <button type="button" className="header-button">
            Login
          </button>
        </nav>
      </div>

      <div
        className={`header-nav-backdrop ${menuOpen ? 'is-visible' : ''}`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />
      <div
        id="mobile-nav-drawer"
        className={`header-nav-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <Link to="/" className="nav-link nav-link-drawer" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/search" className="nav-link nav-link-drawer" onClick={() => setMenuOpen(false)}>
          Browse
        </Link>
      </div>
    </header>
  )
}

export default Header
