import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Menu, X, Zap } from 'lucide-react'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Image AI', path: '/image' },
  { label: 'Video AI', path: '/video' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Pricing', path: '/pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Sparkles size={18} />
          </div>
          <span className={styles.logoText}>
            Sora<span className="gradient-text">AI</span>
          </span>
          <span className={`badge badge-purple ${styles.logoBadge}`}>2.0</span>
        </Link>

        {/* Desktop Nav */}
        <div className={styles.links}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`${styles.link} ${location.pathname === link.path ? styles.active : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <Link to="/image" className={`btn btn-primary ${styles.ctaBtn}`}>
            <Zap size={16} />
            Start Creating
          </Link>
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`${styles.mobileLink} ${location.pathname === link.path ? styles.mobileActive : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/image" className={`btn btn-primary ${styles.mobileCta}`}>
            <Zap size={16} />
            Start Creating Free
          </Link>
        </div>
      )}
    </nav>
  )
}
