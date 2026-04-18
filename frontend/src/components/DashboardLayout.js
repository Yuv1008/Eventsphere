// Yuvraj Singh Goraya #300206199
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  ListTodo, 
  Calendar as CalendarIcon, 
  Map as MapIcon, 
  Settings as SettingsIcon, 
  Plus, 
  LogOut,
  Bell
} from 'lucide-react'

const EventSphereLogo = ({ className = "", style = {} }) => (
  <div className={`flex items-center gap-2 ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', ...style }}>
    <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" stroke="#1e293b" strokeWidth="2" strokeDasharray="4 4" style={{ opacity: 0.2 }} />
      <circle cx="16" cy="16" r="8" fill="url(#logo-gradient-dashboard)" />
      <defs>
        <linearGradient id="logo-gradient-dashboard" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f43f5e" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
    <span style={{ fontWeight: 800, fontSize: '1.6rem', letterSpacing: '-0.04em', color: '#1e293b', fontFamily: 'var(--font-heading)' }}>EventSphere</span>
  </div>
)

export default function DashboardLayout({ children, title }) {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) router.push('/auth')
  }, [router])

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Events', path: '/dashboard/events', icon: ListTodo },
    { name: 'Calendar', path: '/dashboard/calendar', icon: CalendarIcon },
    { name: 'Maps', path: '/dashboard/map', icon: MapIcon },
    { name: 'Settings', path: '/dashboard/settings', icon: SettingsIcon },
  ]

  const handleLogout = () => {
    localStorage.removeItem('token')
    router.push('/auth')
  }

  return (
    <div className="layout-root">
      {/* Animated Mesh Background Layers */}
      <div className="animated-mesh-bg">
        <div className="mesh-blob" style={{ background: 'var(--bg-mesh-1)', width: '800px', height: '800px', top: '-200px', left: '-100px' }}></div>
        <div className="mesh-blob" style={{ background: 'var(--bg-mesh-2)', width: '1000px', height: '1000px', bottom: '-400px', right: '-200px', animationDelay: '-5s' }}></div>
        <div className="mesh-blob" style={{ background: 'var(--bg-mesh-3)', width: '600px', height: '600px', top: '20%', right: '10%', animationDelay: '-12s' }}></div>
      </div>

      {/* Top Navigation Bar */}
      <header className={`top-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          {/* Left: Brand */}
          <div className="nav-left">
            <Link href="/dashboard" style={{ textDecoration: 'none' }}>
              <EventSphereLogo />
            </Link>
          </div>

          {/* Center: Navigation Tabs */}
          <nav className="nav-center">
            <div className="nav-pills premium-glass">
              {navItems.map((item) => {
                const isActive = router.pathname === item.path
                return (
                  <Link key={item.path} href={item.path} style={{ textDecoration: 'none' }}>
                    <div className={`nav-pill ${isActive ? 'active' : ''}`}>
                      <item.icon size={18} />
                      <span>{item.name}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Right: Actions */}
          <div className="nav-right">
            <Link href="/dashboard/events/create" style={{ textDecoration: 'none' }}>
              <button className="btn-new">
                <Plus size={18} /> New
              </button>
            </Link>
            <button className="icon-action-btn premium-glass">
              <Bell size={20} />
            </button>
            <button className="icon-action-btn logout-btn premium-glass" onClick={handleLogout}>
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={router.pathname}
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <style jsx global>{`
        /* Dashboard Theme Overrides */
        :root {
          --primary: #f43f5e;
          --primary-light: #fef2f2;
          --bg-main: #fbfbfe;
          --text-main: #1a1a1a;
          --text-sub: #64748b;
          --border-light: rgba(244, 63, 94, 0.08);
          --shadow-soft: 0 10px 40px rgba(244, 63, 94, 0.05);
        }

        body {
          margin: 0;
          background: var(--bg-main) !important;
          color: var(--text-main) !important;
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .layout-root {
          min-height: 100vh;
          width: 100%;
          position: relative;
        }

        /* Nav Styles */
        .top-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 90px;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-light);
          z-index: 1000;
          transition: 0.4s var(--transition-smooth);
          display: flex;
          align-items: center;
        }

        .top-nav.scrolled {
          height: 72px;
          background: rgba(255, 255, 255, 0.85);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.03);
        }

        .nav-container {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 2.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-left { flex: 1; }
        .nav-center { flex: 2; display: flex; justify-content: center; }
        .nav-right { flex: 1; display: flex; align-items: center; justify-content: flex-end; gap: 0.75rem; }

        /* Nav Pills (Center) */
        .nav-pills {
          display: flex;
          padding: 4px;
          border-radius: 9999px;
          gap: 4px;
        }

        .nav-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 24px;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #64748b;
          cursor: pointer;
          transition: 0.3s var(--transition-smooth);
        }

        .nav-pill:hover {
          color: var(--primary);
          background: rgba(244, 63, 94, 0.04);
        }

        .nav-pill.active {
          background: #ffffff;
          color: var(--primary);
          box-shadow: 0 4px 15px rgba(244, 63, 94, 0.12);
        }

        /* Buttons */
        .btn-new {
          background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%);
          color: #fff;
          border: none;
          padding: 12px 28px;
          border-radius: 14px;
          font-weight: 800;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: 0.4s var(--transition-smooth);
          box-shadow: 0 10px 25px rgba(244, 63, 94, 0.25);
        }

        .btn-new:hover {
          opacity: 0.9;
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(244, 63, 94, 0.4);
        }

        .icon-action-btn {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s;
        }

        .icon-action-btn:hover {
          color: var(--primary);
          background: #ffffff;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          transform: scale(1.05);
        }

        /* Main Content area */
        .main-content {
          padding-top: 130px;
          padding-bottom: 5rem;
          padding-left: 2.5rem;
          padding-right: 2.5rem;
          max-width: 1600px;
          margin: 0 auto;
          box-sizing: border-box;
          min-height: calc(100vh - 130px);
        }
      `}</style>

    </div>
  )
}
