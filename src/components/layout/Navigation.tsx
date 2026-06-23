import { useState } from "react"
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useStickyNav } from '../../hooks/useStickyNav'
import { scrollToTop } from '../../hooks/useLenis'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Bible Dictionary', to: '/bible-dictionary' },
  { label: 'Devotionals', to: '/devotionals' },
  { label: 'Resources', to: '/resources' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export function Navigation() {
  const { isScrolled } = useStickyNav()
  const [menuOpen, setMenuOpen] = useState(false)
  

  const handleNavClick = () => {
    setMenuOpen(false)
    scrollToTop()
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: 'var(--color-navy)',
          boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.2)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        <nav style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}>
          {/* Logo */}
          <Link to="/" onClick={handleNavClick} style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '0.02em',
            }}>
              Bible Words <span style={{ color: 'var(--color-gold)' }}>Made Simple</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul style={{
            display: 'flex',
            gap: '28px',
            listStyle: 'none',
            alignItems: 'center',
          }} className="desktop-nav">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={handleNavClick}
                  end={link.to === '/'}
                  style={({ isActive }) => ({
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    color: isActive ? 'var(--color-gold)' : 'rgba(255,255,255,0.85)',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                    letterSpacing: '0.04em',
                  })}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '8px',
              display: 'none',
            }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          backgroundColor: 'var(--color-navy)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '32px',
        }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={handleNavClick}
              end={link.to === '/'}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                fontWeight: 600,
                color: isActive ? 'var(--color-gold)' : '#fff',
                textDecoration: 'none',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 991px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  )
}
