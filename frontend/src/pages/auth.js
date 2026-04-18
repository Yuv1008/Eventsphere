// Yuvraj Singh Goraya #300206199
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import axios from 'axios'
import { Eye, EyeOff, ChevronLeft, ArrowRight } from 'lucide-react'
import CinematicBackground from '../components/CinematicBackground'

const EventSphereLogo = ({ className = "", style = {} }) => (
  <div className={`flex items-center gap-2 ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', ...style }}>
    <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="16" cy="16" r="8" fill="url(#logo-gradient-auth)" />
      <defs>
        <linearGradient id="logo-gradient-auth" x1="8" y1="8" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f43f5e" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
    <span style={{ fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.02em', color: '#fff' }}>EventSphere</span>
  </div>
)

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18">
    <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" />
    <path fill="#FBBC05" d="M3.964 10.705A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.705V4.963H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.037l3.007-2.332z" />
    <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.963L3.964 7.295C4.672 5.168 6.656 3.58 9 3.58z" />
  </svg>
)

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
    <path d="M15.03 10.62c-.03 2.12 1.8 3.12 1.83 3.15-.02.04-.28.97-.93 1.92-.56.83-1.15 1.65-2.06 1.67-.91.01-1.21-.55-2.25-.55s-1.37.54-2.23.56c-.9.02-1.57-.88-2.13-1.69-1.14-1.65-2-4.66-.82-6.72.58-1.02 1.64-1.67 2.76-1.69 1.05-.02 2.05.71 2.69.71.64 0 1.67-.75 2.75-.64.45.02 1.73.18 2.55 1.38-.07.04-1.53.89-1.51 2.6zM13.07 3.5c.48-.58.8-1.38.71-2.19-.71.03-1.51.48-2.02 1.07-.46.52-.86 1.35-.75 2.13.78.06 1.58-.43 2.06-1.01z" />
  </svg>
)

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(null)
  const [errors, setErrors] = useState({})
  const router = useRouter()

  useEffect(() => {
    if (router.isReady) {
      const { mode, email } = router.query
      if (mode === 'signup') setIsLogin(false)
      if (email) setFormData(prev => ({ ...prev, email }))
    }
  }, [router.isReady, router.query])

  const toggleAuth = () => {
    setIsLogin(!isLogin)
    setErrors({})
    setServerError(null)
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null })
    }
  }

  const validate = () => {
    const errs = {}
    if (!formData.username) errs.username = 'Username is required'
    if (!isLogin && !formData.email) errs.email = 'Email is required'
    if (!formData.password) errs.password = 'Password is required'
    if (!isLogin && formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match'
    }
    return errs
  }

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (loading) return;

    setServerError(null);
    setErrors({});
    
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        // --- Step 1: Sign In using fetch ---
        const response = await fetch('http://localhost:8000/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            username: formData.username,
            password: formData.password,
          })
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem('token', data.access_token);
          router.push('/dashboard');
        } else {
          setServerError(data.detail || "Incorrect username or password");
        }
      } else {
        // --- Step 1: Sign up using fetch ---
        const signupResponse = await fetch('http://localhost:8000/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password,
          })
        });

        const signupData = await signupResponse.json();

        if (signupResponse.status === 400) {
          const detail = signupData.detail;
          if (detail === "Username already registered") {
            setErrors(prev => ({ ...prev, username: detail }));
          } else if (detail === "Email already registered") {
            setErrors(prev => ({ ...prev, email: detail }));
          } else {
            setServerError(detail);
          }
          setLoading(false);
          return;
        }

        if (!signupResponse.ok) {
          setServerError(signupData.detail || "Signup failed. Please try again.");
          setLoading(false);
          return;
        }

        // --- Step 2: Automatic Token Retrieval ---
        const loginResponse = await fetch('http://localhost:8000/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            username: formData.username,
            password: formData.password,
          })
        });

        const loginData = await loginResponse.json();
        
        if (loginResponse.ok) {
          localStorage.setItem('token', loginData.access_token);
          router.push('/dashboard');
        } else {
          setServerError("Account created, but sign-in failed. Please log in manually.");
        }
      }
    } catch (err) {
      console.error('Network Error:', err);
      setServerError("Connection error. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-root">
      <Head>
        <title>{`${isLogin ? 'Sign In' : 'Register'} | EventSphere`}</title>
      </Head>

      <div className="auth-split">

        {/* Left Side: Branding & Cinematic Background */}
        <div className="side-visual">
          <CinematicBackground videoUrl="/Concert_Video_Generation_Request.mp4" overlayColor="rgba(0,0,0,0.65)" />

          <div className="visual-body">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <EventSphereLogo style={{ marginBottom: '2.5rem' }} />
              <h1 className="visual-h1">Your events, <br /> <span className="blue-text gradient-text">beautifully organized.</span></h1>
              <p className="visual-p">Sign in to access your dashboard and start planning.</p>

              <div className="visual-decorators">
                <div className="decorator-line"></div>
                <span>Architecture for the Modern Planner</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Glass Auth Form */}
        <div className="side-form">
          <div className="form-background-noise"></div>

          <motion.div
            className="auth-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="auth-card-noir ultra-glass">
              <div className="auth-header">
                <Link href="/">
                  <div className="back-link-glass">
                    <ChevronLeft size={20} /> Back to Home
                  </div>
                </Link>
                <h2 className="title-noir">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                <p className="subtitle-noir">{isLogin ? 'Enter your details to continue.' : 'Join the elite event planning community.'}</p>
              </div>

              {serverError && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-banner-noir">
                  {serverError}
                </motion.div>
              )}

              <div className="social-grid">
                <button className="social-btn-noir"><GoogleIcon /> Google</button>
                <button className="social-btn-noir"><AppleIcon /> Apple</button>
              </div>

              <div className="divider-noir">
                <span>or continue with email</span>
              </div>

              <form onSubmit={handleSubmit} className="auth-form">
                <div className="field-group">
                  <label className="field-label">Username</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className={`field-input ${errors.username ? 'error' : ''}`}
                    placeholder="architect_one"
                  />
                  {errors.username && <p className="error-hint">{errors.username}</p>}
                </div>

                <AnimatePresence>
                  {!isLogin && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="field-group overflow-hidden"
                    >
                      <label className="field-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`field-input ${errors.email ? 'error' : ''}`}
                        placeholder="planner@eventsphere.com"
                      />
                      {errors.email && <p className="error-hint">{errors.email}</p>}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="field-group">
                  <label className="field-label">Password</label>
                  <div className="password-wrap">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`field-input ${errors.password ? 'error' : ''}`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      className="pwd-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && <p className="error-hint">{errors.password}</p>}
                </div>

                <AnimatePresence>
                  {!isLogin && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="field-group overflow-hidden"
                    >
                      <label className="field-label">Confirm Password</label>
                      <input
                        type={showPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className={`field-input ${errors.confirmPassword ? 'error' : ''}`}
                        placeholder="••••••••"
                      />
                      {errors.confirmPassword && <p className="error-hint">{errors.confirmPassword}</p>}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button type="submit" disabled={loading} className="btn-noir-primary">
                  {loading ? (isLogin ? 'Verifying...' : 'Designing...') : (isLogin ? 'Sign In' : 'Create Account')}
                  <ArrowRight size={18} />
                </button>

                <p className="switch-text">
                  {isLogin ? "No account yet?" : "Already a member?"}
                  <span onClick={toggleAuth}>
                    {isLogin ? ' Create One' : ' Sign In'}
                  </span>
                </p>
              </form>
            </div>
          </motion.div>
        </div>

      </div>

      <style jsx>{`
        .auth-root { min-height: 100vh; background: #050505; color: #fff; overflow-x: hidden; }
        .auth-split { display: flex; min-height: 100vh; }

        /* LEFT SIDE */
        .side-visual { flex: 1.25; position: relative; display: flex; align-items: center; padding: 6rem; overflow: hidden; border-right: 1px solid rgba(255,255,255,0.05); }
        .visual-body { position: relative; z-index: 10; max-width: 600px; }
        .visual-h1 { font-size: 4.5rem; font-weight: 900; line-height: 1.1; letter-spacing: -0.04em; margin-bottom: 2rem; }
        .visual-p { font-size: 1.4rem; color: rgba(255,255,255,0.5); line-height: 1.6; margin-bottom: 4rem; letter-spacing: 0.02em; }
        
        .blue-text { color: #f43f5e; }
        .gradient-text { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        .visual-decorators { display: flex; align-items: center; gap: 1.5rem; color: rgba(255,255,255,0.3); font-size: 0.85rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.2em; }
        .decorator-line { width: 40px; height: 1px; background: rgba(255,255,255,0.2); }

        /* RIGHT SIDE */
        .side-form { flex: 1; display: flex; align-items: center; justify-content: center; position: relative; padding: 4rem; background: #020205; }
        .form-background-noise { position: absolute; inset: 0; opacity: 0.03; pointer-events: none; background: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E"); }

        .auth-card-noir { width: 100%; max-width: 480px; position: relative; z-index: 10; padding: 4rem; border-radius: 2.5rem; border: 1px solid rgba(255,255,255,0.06); }
        .ultra-glass { background: rgba(255,255,255,0.01); backdrop-filter: blur(25px); box-shadow: 0 50px 100px rgba(0,0,0,0.5); }

        .auth-header { margin-bottom: 3rem; }
        .back-link-glass { display: flex; align-items: center; gap: 8px; color: rgba(255,255,255,0.4); font-size: 0.9rem; font-weight: 600; cursor: pointer; margin-bottom: 2rem; transition: 0.3s; }
        .back-link-glass:hover { color: #fff; transform: translateX(-4px); }
        .title-noir { font-size: 2.25rem; font-weight: 900; letter-spacing: -0.03em; margin-bottom: 0.75rem; }
        .subtitle-noir { font-size: 1rem; color: rgba(255,255,255,0.4); letter-spacing: 0.01em; }

        .social-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2.5rem; }
        .social-btn-noir { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 1rem; color: #fff; font-weight: 700; font-size: 0.9rem; cursor: pointer; transition: 0.3s; }
        .social-btn-noir:hover { background: rgba(255,255,255,0.08); border-color: #8b5cf6; transform: translateY(-2px); }

        .divider-noir { position: relative; text-align: center; margin: 2rem 0; }
        .divider-noir::before { content:''; position: absolute; top:50%; left:0; width:100%; height:1px; background: rgba(255,255,255,0.05); }
        .divider-noir span { position: relative; background: #020205; padding: 0 1rem; color: rgba(255,255,255,0.25); font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; }

        .auth-form { display: flex; flex-direction: column; gap: 1.75rem; }
        .field-group { display: flex; flex-direction: column; gap: 0.75rem; }
        .field-label { font-size: 0.75rem; color: rgba(255,255,255,0.5); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
        .field-input { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 1rem; padding: 1rem 1.25rem; color: #fff; font-size: 1rem; transition: 0.3s; outline: none; width: 100%; box-sizing: border-box; }
        .field-input:focus { border-color: #f43f5e; background: rgba(244, 63, 94, 0.05); }
        .field-input.error { border-color: #ef4444; }
        .error-hint { color: #ef4444; font-size: 0.85rem; font-weight: 600; margin-top: 5px; }

        .password-wrap { position: relative; }
        .pwd-toggle { position: absolute; right: 1.25rem; top: 50%; transform: translateY(-50%); background: none; border: none; color: rgba(255,255,255,0.3); cursor: pointer; display: flex; }
        .pwd-toggle:hover { color: #fff; }

        .btn-noir-primary { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none; border-radius: 1rem; padding: 1.1rem; font-weight: 800; font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 12px; transition: all 0.4s; box-shadow: 0 10px 30px rgba(244, 63, 94, 0.25); margin-top: 1rem; }
        .btn-noir-primary:hover { opacity: 0.9; transform: translateY(-3px); box-shadow: 0 20px 40px rgba(244, 63, 94, 0.4); }

        .switch-text { text-align: center; font-size: 0.9rem; color: rgba(255,255,255,0.4); margin-top: 1rem; }
        .switch-text span { color: #f43f5e; font-weight: 800; margin-left: 6px; cursor: pointer; transition: 0.2s; }
        .switch-text span:hover { text-decoration: underline; color: #fff; }

        .error-banner-noir { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #ef4444; padding: 1rem; border-radius: 1rem; font-size: 0.9rem; font-weight: 600; margin-bottom: 2rem; }

        @media (max-width: 1024px) {
          .auth-split { flex-direction: column; }
          .side-visual { padding: 4rem 2rem; height: 40vh; flex: none; border-right: none; border-bottom: 1px solid rgba(255,255,255,0.05); }
          .visual-h1 { font-size: 2.5rem; }
          .side-form { padding: 4rem 1.5rem; }
          .auth-card-noir { padding: 2.5rem; }
        }
      `}</style>
    </div>
  )
}
