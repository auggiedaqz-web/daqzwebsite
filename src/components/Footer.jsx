import { Link } from 'react-router-dom'
import { Sparkles, Twitter, Github, Youtube, Instagram } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}><Sparkles size={18} /></div>
              <span className={styles.logoText}>Sora<span className="gradient-text">AI</span></span>
            </Link>
            <p className={styles.tagline}>
              The most powerful AI video and image generation platform. Create stunning visuals from text in seconds.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" className={styles.social} aria-label="GitHub"><Github size={18} /></a>
              <a href="#" className={styles.social} aria-label="YouTube"><Youtube size={18} /></a>
              <a href="#" className={styles.social} aria-label="Instagram"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div className={styles.cols}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Product</h4>
              <Link to="/image" className={styles.colLink}>Image Generation</Link>
              <Link to="/video" className={styles.colLink}>Video Generation</Link>
              <Link to="/gallery" className={styles.colLink}>Gallery</Link>
              <Link to="/pricing" className={styles.colLink}>Pricing</Link>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Features</h4>
              <a href="#" className={styles.colLink}>Text to Image</a>
              <a href="#" className={styles.colLink}>Text to Video</a>
              <a href="#" className={styles.colLink}>Image to Video</a>
              <a href="#" className={styles.colLink}>Style Transfer</a>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Company</h4>
              <a href="#" className={styles.colLink}>About</a>
              <a href="#" className={styles.colLink}>Blog</a>
              <a href="#" className={styles.colLink}>Careers</a>
              <a href="#" className={styles.colLink}>Contact</a>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Legal</h4>
              <a href="#" className={styles.colLink}>Privacy Policy</a>
              <a href="#" className={styles.colLink}>Terms of Service</a>
              <a href="#" className={styles.colLink}>Cookie Policy</a>
              <a href="#" className={styles.colLink}>DMCA</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© 2025 SoraAI. All rights reserved.</p>
          <p className={styles.copy}>Built with next-generation AI technology</p>
        </div>
      </div>
    </footer>
  )
}
