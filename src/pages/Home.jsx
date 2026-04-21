import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import {
  Sparkles, Zap, Image, Video, Star, ArrowRight,
  Play, ChevronRight, Globe, Shield, Clock, Cpu,
  Wand2, Film, Palette, Layers
} from 'lucide-react'
import styles from './Home.module.css'

const HERO_PROMPTS = [
  'A futuristic city floating in the clouds at sunset...',
  'An astronaut surfing a neon wave in space...',
  'A dragon made of crystal flying over mountains...',
  'A cyberpunk street market in the rain at night...',
  'A magical forest with glowing mushrooms and fairies...',
]

const FEATURES = [
  {
    icon: <Wand2 size={24} />,
    title: 'Text to Image',
    desc: 'Transform any text description into stunning, photorealistic images in seconds using our advanced diffusion models.',
    color: '#7c3aed',
    badge: 'Popular',
  },
  {
    icon: <Film size={24} />,
    title: 'Text to Video',
    desc: 'Generate cinematic videos up to 60 seconds from a simple text prompt. Full HD, 60fps output.',
    color: '#06b6d4',
    badge: 'New',
  },
  {
    icon: <Palette size={24} />,
    title: 'Style Transfer',
    desc: 'Apply any artistic style to your images and videos. From Van Gogh to cyberpunk, the possibilities are endless.',
    color: '#ec4899',
    badge: null,
  },
  {
    icon: <Layers size={24} />,
    title: 'Image to Video',
    desc: 'Bring your static images to life with AI-powered animation. Create smooth, natural motion from any photo.',
    color: '#f59e0b',
    badge: 'Beta',
  },
]

const STATS = [
  { value: '50M+', label: 'Images Generated' },
  { value: '5M+', label: 'Videos Created' },
  { value: '2M+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
]

const GALLERY_ITEMS = [
  { type: 'image', prompt: 'Neon cyberpunk city', gradient: 'linear-gradient(135deg, #1a0533 0%, #0d1b4b 50%, #001a33 100%)', emoji: '🌆' },
  { type: 'video', prompt: 'Ocean waves at sunset', gradient: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 50%, #1a0a00 100%)', emoji: '🌊' },
  { type: 'image', prompt: 'Crystal dragon in mountains', gradient: 'linear-gradient(135deg, #001a1a 0%, #003333 50%, #001a33 100%)', emoji: '🐉' },
  { type: 'video', prompt: 'Space nebula explosion', gradient: 'linear-gradient(135deg, #0d0033 0%, #1a0066 50%, #000d33 100%)', emoji: '🌌' },
  { type: 'image', prompt: 'Magical forest at dawn', gradient: 'linear-gradient(135deg, #001a00 0%, #003300 50%, #001a0d 100%)', emoji: '🌲' },
  { type: 'image', prompt: 'Futuristic robot portrait', gradient: 'linear-gradient(135deg, #1a1a00 0%, #333300 50%, #1a0d00 100%)', emoji: '🤖' },
]

const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Creative Director',
    company: 'PixelStudio',
    text: 'SoraAI has completely transformed our creative workflow. We can prototype visual concepts in minutes instead of days.',
    avatar: '👩‍💼',
    stars: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Film Director',
    company: 'NovaCinema',
    text: 'The video generation quality is absolutely mind-blowing. I use it for pre-visualization and it saves us thousands in production costs.',
    avatar: '🎬',
    stars: 5,
  },
  {
    name: 'Aiko Tanaka',
    role: 'Game Artist',
    company: 'NeonForge Games',
    text: 'Best AI image generator I\'ve ever used. The style consistency and detail level is unmatched by any other tool.',
    avatar: '🎮',
    stars: 5,
  },
]

export default function Home() {
  const [promptIdx, setPromptIdx] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  // Typewriter effect
  useEffect(() => {
    const current = HERO_PROMPTS[promptIdx]
    const speed = isDeleting ? 30 : 60

    if (!isDeleting && displayText === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000)
      return
    }
    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setPromptIdx(i => (i + 1) % HERO_PROMPTS.length)
      return
    }

    timeoutRef.current = setTimeout(() => {
      setDisplayText(prev =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      )
    }, speed)

    return () => clearTimeout(timeoutRef.current)
  }, [displayText, isDeleting, promptIdx])

  return (
    <main className={styles.main}>
      {/* Background orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <span className="badge badge-purple">
                <Sparkles size={12} />
                Introducing Sora AI 2.0
              </span>
              <span className="badge badge-cyan">
                <Zap size={12} />
                Now with Video Generation
              </span>
            </div>

            <h1 className={styles.heroTitle}>
              Create Stunning
              <br />
              <span className="gradient-text">AI Videos & Images</span>
              <br />
              in Seconds
            </h1>

            <p className={styles.heroSubtitle}>
              The most advanced AI generation platform. Turn your imagination into
              breathtaking visuals with just a text prompt. No design skills needed.
            </p>

            {/* Prompt demo */}
            <div className={styles.promptDemo}>
              <div className={styles.promptInput}>
                <Sparkles size={18} className={styles.promptIcon} />
                <span className={styles.promptText}>
                  {displayText}
                  <span className={styles.cursor}>|</span>
                </span>
              </div>
              <Link to="/image" className={`btn btn-primary ${styles.promptBtn}`}>
                <Zap size={16} />
                Generate
              </Link>
            </div>

            <div className={styles.heroCtas}>
              <Link to="/image" className={`btn btn-primary ${styles.heroBtn}`}>
                <Image size={18} />
                Generate Image
              </Link>
              <Link to="/video" className={`btn btn-primary ${styles.heroBtn} ${styles.heroBtnVideo}`}>
                <Video size={18} />
                Generate Video
              </Link>
              <Link to="/gallery" className={`btn btn-secondary ${styles.heroBtn}`}>
                <Play size={18} />
                View Gallery
              </Link>
            </div>

            <div className={styles.heroTrust}>
              <div className={styles.trustAvatars}>
                {['👩‍💻', '👨‍🎨', '👩‍🎬', '👨‍💼', '👩‍🔬'].map((a, i) => (
                  <span key={i} className={styles.trustAvatar} style={{ zIndex: 5 - i }}>{a}</span>
                ))}
              </div>
              <div>
                <div className={styles.trustStars}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />)}
                </div>
                <p className={styles.trustText}>Loved by 2M+ creators worldwide</p>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className={styles.heroVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualGrid}>
                {GALLERY_ITEMS.slice(0, 4).map((item, i) => (
                  <div key={i} className={styles.visualItem} style={{ background: item.gradient }}>
                    <span className={styles.visualEmoji}>{item.emoji}</span>
                    {item.type === 'video' && (
                      <div className={styles.videoTag}>
                        <Play size={10} fill="white" />
                        VIDEO
                      </div>
                    )}
                    <div className={styles.visualOverlay}>
                      <p className={styles.visualPrompt}>{item.prompt}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.visualBadge}>
                <Sparkles size={14} />
                AI Generated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            {STATS.map((s, i) => (
              <div key={i} className={styles.statItem}>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="badge badge-purple"><Cpu size={12} /> Capabilities</span>
            <h2 className={styles.sectionTitle}>Everything you need to create</h2>
            <p className={styles.sectionSubtitle}>
              From photorealistic images to cinematic videos — our AI handles it all with unprecedented quality and speed.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {FEATURES.map((f, i) => (
              <div key={i} className={`card ${styles.featureCard}`}>
                <div className={styles.featureIcon} style={{ background: `${f.color}20`, color: f.color }}>
                  {f.icon}
                </div>
                <div className={styles.featureHeader}>
                  <h3 className={styles.featureTitle}>{f.title}</h3>
                  {f.badge && (
                    <span className={`badge ${f.badge === 'New' ? 'badge-cyan' : f.badge === 'Popular' ? 'badge-purple' : 'badge-green'}`}>
                      {f.badge}
                    </span>
                  )}
                </div>
                <p className={styles.featureDesc}>{f.desc}</p>
                <Link to={f.title.includes('Video') ? '/video' : '/image'} className={styles.featureLink}>
                  Try it now <ChevronRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section className={styles.gallerySection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="badge badge-cyan"><Globe size={12} /> Community</span>
            <h2 className={styles.sectionTitle}>Created by our community</h2>
            <p className={styles.sectionSubtitle}>
              Millions of creators are already using SoraAI to bring their visions to life.
            </p>
          </div>

          <div className={styles.galleryGrid}>
            {GALLERY_ITEMS.map((item, i) => (
              <div key={i} className={styles.galleryItem} style={{ background: item.gradient }}>
                <span className={styles.galleryEmoji}>{item.emoji}</span>
                {item.type === 'video' && (
                  <div className={styles.galleryVideoTag}>
                    <Play size={12} fill="white" />
                    VIDEO
                  </div>
                )}
                <div className={styles.galleryOverlay}>
                  <p className={styles.galleryPrompt}>{item.prompt}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.galleryFooter}>
            <Link to="/gallery" className={`btn btn-secondary`}>
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className={styles.howItWorks}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="badge badge-green"><Zap size={12} /> Simple Process</span>
            <h2 className={styles.sectionTitle}>Create in 3 simple steps</h2>
          </div>

          <div className={styles.stepsGrid}>
            {[
              { num: '01', title: 'Describe your vision', desc: 'Type any text prompt describing what you want to create. Be as detailed or as simple as you like.', icon: '✍️' },
              { num: '02', title: 'AI generates it', desc: 'Our advanced AI models process your prompt and generate stunning visuals in seconds.', icon: '⚡' },
              { num: '03', title: 'Download & share', desc: 'Download your creation in full resolution and share it with the world. It\'s that simple.', icon: '🚀' },
            ].map((step, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.stepNum}>{step.num}</div>
                <div className={styles.stepEmoji}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                {i < 2 && <div className={styles.stepArrow}><ArrowRight size={20} /></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="badge badge-purple"><Star size={12} /> Reviews</span>
            <h2 className={styles.sectionTitle}>Loved by creators</h2>
          </div>

          <div className={styles.testimonialsGrid}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className={`card ${styles.testimonialCard}`}>
                <div className={styles.testimonialStars}>
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p className={styles.testimonialText}>"{t.text}"</p>
                <div className={styles.testimonialAuthor}>
                  <span className={styles.testimonialAvatar}>{t.avatar}</span>
                  <div>
                    <div className={styles.testimonialName}>{t.name}</div>
                    <div className={styles.testimonialRole}>{t.role} at {t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className={styles.whyUs}>
        <div className="container">
          <div className={styles.whyGrid}>
            {[
              { icon: <Zap size={20} />, title: 'Lightning Fast', desc: 'Generate images in under 3 seconds and videos in under 30 seconds.' },
              { icon: <Shield size={20} />, title: 'Privacy First', desc: 'Your prompts and creations are never used to train our models.' },
              { icon: <Clock size={20} />, title: '24/7 Available', desc: '99.9% uptime guarantee. Create anytime, anywhere, on any device.' },
              { icon: <Globe size={20} />, title: 'Global CDN', desc: 'Ultra-fast delivery worldwide with our distributed infrastructure.' },
            ].map((item, i) => (
              <div key={i} className={styles.whyItem}>
                <div className={styles.whyIcon}>{item.icon}</div>
                <h3 className={styles.whyTitle}>{item.title}</h3>
                <p className={styles.whyDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaGlow} />
            <span className="badge badge-purple"><Sparkles size={12} /> Get Started Free</span>
            <h2 className={styles.ctaTitle}>Ready to create something amazing?</h2>
            <p className={styles.ctaSubtitle}>
              Join 2 million creators. No credit card required. Start generating for free today.
            </p>
            <div className={styles.ctaBtns}>
              <Link to="/image" className={`btn btn-primary ${styles.ctaMainBtn}`}>
                <Image size={18} />
                Generate Image Free
              </Link>
              <Link to="/video" className={`btn btn-secondary ${styles.ctaMainBtn}`}>
                <Video size={18} />
                Generate Video Free
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
