// Yuvraj Singh Goraya #300206199
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import CinematicBackground from '../components/CinematicBackground'
import { ArrowRight, Play, Calendar, MapPin, CheckCircle, Users, CheckSquare, Globe, Menu, X } from 'lucide-react'

const EventSphereLogo = ({ className = "", style = {} }) => (
  <div className={`flex items-center gap-2 ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', ...style }}>
    <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="16" cy="16" r="8" fill="url(#logo-gradient-space)" />
      <defs>
        <linearGradient id="logo-gradient-space" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f43f5e" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
    <span style={{ fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: '#fff' }}>EventSphere</span>
  </div>
)

export default function LandingPage() {
  const router = useRouter()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95])
  
  const [mounted, setMounted] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!mounted) return null

  return (
    <div className="landing-container">
      <Head>
        <title>EventSphere | Events That Move People</title>
        <meta name="description" content="All-in-one planning tool for people who take events seriously." />
      </Head>

      <motion.div className="scroll-progress" style={{ scaleX }} />

      <nav className={`sticky-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <Link href="/">
            <EventSphereLogo />
          </Link>
          
          <div className="nav-actions">
            <Link href="/auth">
              <span className="nav-link">Sign in</span>
            </Link>
            <Link href="/auth?mode=signup">
              <button className="nav-btn-primary">Get Started</button>
            </Link>
          </div>
        </div>
      </nav>

      {/* SECTION 1: HERO */}
      <section className="hero-section">
        <CinematicBackground videoUrl="/Concert_Video_Generation_Request.mp4" overlayColor="rgba(0,0,0,0.5)" />
        
        <motion.div 
          className="hero-content container centered-content"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="hero-h1">
              Events that <br/> <span className="blue-text gradient-text">move people.</span>
            </h1>
            <p className="hero-p">
              EventSphere is the all-in-one planning tool for people who take their events seriously.
            </p>
            <div className="hero-btns center-btns">
              <Link href="/auth?mode=signup">
                <button className="btn-main-primary">
                  Start Planning <ArrowRight size={20} />
                </button>
              </Link>
              <button className="btn-main-outline">
                <Play size={18} /> Experience the Platform
              </button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 2: EVERYTHING YOU NEED */}
      <section className="features-section">
        <div className="container center-all">
          <motion.div 
            className="section-head centered full-center shifted-right-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="title-section">Everything you <span className="blue-text">need.</span></h2>
            <p className="p-section-straight spaced-sub">Built for real events. From intimate dinners to large conferences — EventSphere has every tool covered.</p>
          </motion.div>

          <div className="features-grid">
            {[
              { 
                icon: <Globe size={28} />, 
                title: "Plan with precision", 
                desc: "Create and manage events with full control over every detail — date, time, location, budget, and more." 
              },
              { 
                icon: <Users size={28} />, 
                title: "Guest management", 
                desc: "Invite guests, track RSVPs, and manage dietary notes — all in one place, no spreadsheets needed." 
              },
              { 
                icon: <CheckSquare size={28} />, 
                title: "Task checklists", 
                desc: "Never miss a detail. Assign tasks with priorities and watch your event come together step by step." 
              },
              { 
                icon: <MapPin size={28} />, 
                title: "Visual event map", 
                desc: "See all your events on an interactive map. Know exactly where everything is happening at a glance." 
              }
            ].map((f, i) => (
              <motion.div 
                key={i}
                className="feature-card-glass ultra-glass"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="f-icon-box">{f.icon}</div>
                <h3>{f.title}</h3>
                <div className="wording-glass-card">
                  <p>{f.desc}</p>
                </div>
                <div className="f-hover-bg"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PROCESS */}
      <section className="process-section">
        <div className="container center-all">
          <motion.div 
            className="section-head centered full-center shifted-right-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="title-section">The process.</h2>
            <p className="p-section spaced-sub">Simple. Intuitive. Powerful.</p>
          </motion.div>

          <div className="process-pipeline">
            {[
              { step: "01", title: "Create your event", desc: "Set the date, location, budget, and details in seconds." },
              { step: "02", title: "Invite your guests", desc: "Add guests and let them RSVP with one simple link." },
              { step: "03", title: "Manage your tasks", desc: "Build a checklist and track progress as the day approaches." },
              { step: "04", title: "Celebrate", desc: "Show up confident, knowing every detail is handled." }
            ].map((p, i) => (
              <motion.div 
                key={i} 
                className="process-node"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              >
                <div className="node-number">{p.step}</div>
                <div className="node-content">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </motion.div>
            ))}
            <div className="process-line-vertical"></div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FINAL CTA */}
      <section className="final-cta-section">
        <div className="container">
          <motion.div 
            className="cta-box-premium split-layout"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="cta-left-centered">
              <EventSphereLogo style={{ justifyContent: 'center', marginBottom: '1.5rem' }} />
              <h2 className="cta-h2-compact central-text">Your next great event <br/> starts <span className="blue-text gradient-text">here.</span></h2>
              <p className="cta-p-compact central-text spaced-sub-cta">Join EventSphere and turn every event into an experience people remember.</p>
            </div>
            <div className="cta-right">
              <Link href="/auth?mode=signup">
                <button className="btn-main-primary compact">
                   Get Started Free <ArrowRight size={18} />
                </button>
              </Link>
            </div>
            <div className="cta-background-glow"></div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="container footer-flex">
          <EventSphereLogo />
          <div className="footer-meta">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>© 2026 EventSphere Inc.</span>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .landing-container { 
          background: #050505; 
          color: #fff; 
          overflow-x: hidden; 
          letter-spacing: 0.015em;
          line-height: 1.6;
        }
        
        .scroll-progress { position: fixed; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(to right, #f43f5e, #8b5cf6); transform-origin: 0%; z-index: 2000; box-shadow: 0 0 10px rgba(244, 63, 94, 0.5); }

        /* STICKY NAV */
        .sticky-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; padding: 1.5rem 0; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); border-bottom: 1px solid transparent; }
        .sticky-nav.scrolled { background: rgba(5, 5, 5, 0.8); backdrop-filter: blur(20px); padding: 1rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .nav-content { display: flex; justify-content: space-between; align-items: center; }
        .nav-actions { display: flex; align-items: center; gap: 2rem; }
        .nav-link { color: rgba(255,255,255,0.7); font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: 0.2s; letter-spacing: 0.05em; }
        .nav-link:hover { color: #fff; }
        .nav-btn-primary { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none; padding: 0.6rem 1.4rem; border-radius: 100px; font-weight: 700; font-size: 0.9rem; cursor: pointer; transition: all 0.3s; letter-spacing: 0.02em; }
        .nav-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(244, 63, 94, 0.3); opacity: 0.9; }

        /* HERO - CENTERED */
        .hero-section { height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; text-align: center; }
        .hero-content { position: relative; z-index: 10; width: 100%; display: flex; flex-direction: column; align-items: center; }
        .hero-h1 { font-size: 5.5rem; font-weight: 900; line-height: 1.05; letter-spacing: -0.04em; margin-bottom: 1.5rem; text-align: center; }
        .hero-p { font-size: 1.5rem; color: rgba(255,255,255,0.6); max-width: 650px; line-height: 1.7; margin-bottom: 3.5rem; margin-left: auto; margin-right: auto; letter-spacing: 0.02em; }
        .hero-btns { display: flex; gap: 1.5rem; align-items: center; justify-content: center; }
        
        .blue-text { color: #f43f5e; }
        .gradient-text { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        .btn-main-primary { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none; padding: 1.2rem 2.5rem; border-radius: 100px; font-weight: 800; font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.4s; box-shadow: 0 10px 30px rgba(244, 63, 94, 0.25); letter-spacing: 0.02em; }
        .btn-main-primary:hover { opacity: 0.9; transform: translateY(-4px) scale(1.02); box-shadow: 0 20px 40px rgba(244, 63, 94, 0.4); }
        .btn-main-outline { background: rgba(255,255,255,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); padding: 1.2rem 2.5rem; border-radius: 100px; font-weight: 700; font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: 0.3s; letter-spacing: 0.02em; }
        .btn-main-outline:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); }

        /* FEATURES SECTION */
        .features-section { padding: 10rem 0; position: relative; }
        .center-all { display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .section-head { margin-bottom: 5rem; max-width: 900px; width: 100%; transition: all 0.5s ease; }
        .section-head.centered { text-align: center; margin: 0 auto 6rem auto; }
        .full-center { display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .shifted-right-header { padding-left: 10%; }
        
        .p-section-straight { font-size: 1.3rem; color: rgba(255,255,255,0.5); line-height: 1.6; white-space: nowrap; letter-spacing: 0.03em; }
        .spaced-sub { margin-bottom: 5rem; } /* Explicit line space requested */
        .title-section { font-size: 4rem; font-weight: 900; letter-spacing: -0.03em; margin-bottom: 1.5rem; }
        .p-section { font-size: 1.3rem; color: rgba(255,255,255,0.5); line-height: 1.6; letter-spacing: 0.03em; }

        .features-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2.5rem; width: 100%; }
        .feature-card-glass { position: relative; padding: 3rem; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 2.5rem; overflow: hidden; transition: all 0.4s; display: flex; flex-direction: column; align-items: center; text-align: center; }
        .ultra-glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(10px); }
        .feature-card-glass:hover { transform: translateY(-10px); border-color: rgba(139, 92, 246, 0.3); background: rgba(139, 92, 246, 0.05); }
        .f-icon-box { width: 64px; height: 64px; background: rgba(139, 92, 246, 0.1); border-radius: 1.2rem; display: flex; align-items: center; justify-content: center; color: #f43f5e; margin-bottom: 2rem; }
        .feature-card-glass h3 { font-size: 1.75rem; font-weight: 800; margin-bottom: 1.5rem; letter-spacing: -0.01em; }
        
        .wording-glass-card { background: rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 1.5rem; border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(5px); }
        .wording-glass-card p { font-size: 1.05rem; color: rgba(255,255,255,0.7); line-height: 1.7; margin: 0; letter-spacing: 0.02em; }
        
        /* PROCESS SECTION */
        .process-section { padding: 10rem 0; background: #0a0a0f; position: relative; }
        .process-pipeline { position: relative; display: flex; flex-direction: column; gap: 6rem; max-width: 800px; margin: 0 auto; text-align: center; align-items: center; }
        .process-node { display: flex; flex-direction: column; align-items: center; gap: 1.5rem; position: relative; z-index: 2; width: 100%; }
        .node-number { width: 80px; height: 80px; background: #151520; border: 2px solid rgba(139,92,246,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 900; color: #f43f5e; flex-shrink: 0; box-shadow: 0 0 30px rgba(0,0,0,0.5); }
        .node-content h4 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; letter-spacing: -0.01em; }
        .node-content p { font-size: 1.2rem; color: rgba(255,255,255,0.5); line-height: 1.7; letter-spacing: 0.02em; }
        .process-line-vertical { position: absolute; left: 50%; top: 40px; bottom: 40px; width: 2px; background: linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.3) 10%, rgba(139, 92, 246, 0.3) 90%, transparent); transform: translateX(-50%); }

        /* FINAL CTA (FINAL REFINED) */
        .final-cta-section { padding: 10rem 0; }
        .cta-box-premium { position: relative; background: #0f0f1a; border-radius: 3rem; padding: 5rem 6rem; overflow: hidden; border: 1px solid rgba(139, 92, 246, 0.1); display: flex; align-items: center; justify-content: space-between; gap: 4rem; }
        .cta-left-centered { position: relative; z-index: 10; flex: 1; text-align: center; display: flex; flex-direction: column; align-items: center; }
        .cta-right { position: relative; z-index: 10; display: flex; align-items: center; justify-content: center; }
        .cta-h2-compact { font-size: 3.5rem; font-weight: 900; line-height: 1.1; margin-bottom: 1.5rem; letter-spacing: -0.04em; }
        .central-text { text-align: center; }
        .cta-p-compact { font-size: 1.2rem; color: rgba(255,255,255,0.6); max-width: 500px; line-height: 1.7; letter-spacing: 0.02em; }
        .spaced-sub-cta { margin-bottom: 2rem; } /* Requested line space for CTA */
        .btn-main-primary.compact { padding: 1rem 2.5rem; font-size: 1rem; border-radius: 100px; letter-spacing: 0.03em; }
        .cta-background-glow { position: absolute; top: 50%; right: 10%; transform: translate(0, -50%); width: 400px; height: 400px; background: radial-gradient(circle, rgba(244, 63, 94, 0.1) 0%, transparent 70%); pointer-events: none; }

        /* FOOTER */
        .landing-footer { padding: 5rem 0; border-top: 1px solid rgba(255,255,255,0.05); }
        .footer-flex { display: flex; justify-content: space-between; align-items: center; }
        .footer-meta { display: flex; gap: 3rem; color: rgba(255,255,255,0.4); font-weight: 600; font-size: 0.9rem; letter-spacing: 0.05em; }

        @media (max-width: 1024px) {
          .hero-h1 { font-size: 4rem; }
          .features-grid { grid-template-columns: 1fr; }
          .title-section { font-size: 3rem; }
          .cta-box-premium { flex-direction: column; text-align: center; padding: 4rem 2rem; align-items: center; }
          .cta-left-centered { text-align: center; }
          .cta-h2-compact { font-size: 2.5rem; }
          .hero-btns { flex-direction: column; align-items: center; }
          .footer-flex { flex-direction: column; gap: 3rem; align-items: center; }
          .p-section-straight { white-space: normal; }
          .shifted-right-header { padding-left: 0; }
        }
      `}</style>
    </div>
  )
}
