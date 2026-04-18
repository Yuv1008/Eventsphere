// Yuvraj Singh Goraya #300206199
import DashboardLayout from '../../components/DashboardLayout'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown, CheckCircle2, User, Key, Bell, Shield, Wallet, Upload, Link2, CreditCard, XCircle, LogOut } from 'lucide-react'

const Card = ({ children, className = '', ...props }) => (
  <div className={`light-card ${className}`} {...props}>
    {children}
  </div>
)

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Profile')
  const [saveStatus, setSaveStatus] = useState(null)
  
  const [profile, setProfile] = useState({
    firstName: '', lastName: '', email: '', phone: '', company: '', bio: ''
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      const response = await axios.get('http://localhost:8000/users/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = response.data
      setProfile({
        firstName: data.first_name || '',
        lastName: data.last_name || '',
        email: data.email || '',
        phone: data.phone || '',
        company: data.company || '',
        bio: data.bio || ''
      })
    } catch (err) {
      console.error('Failed to fetch profile', err)
    }
  }

  const handleInputChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  const handleSave = async () => {
    try {
      setSaveStatus('saving')
      const token = localStorage.getItem('token')
      await axios.put('http://localhost:8000/users/me', {
        first_name: profile.firstName,
        last_name: profile.lastName,
        email: profile.email,
        phone: profile.phone,
        company: profile.company,
        bio: profile.bio
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSaveStatus('success')
      setTimeout(() => setSaveStatus(null), 3000)
    } catch (err) {
      console.error('Failed to save profile', err)
      setSaveStatus('error')
    }
  }

  const [brandColor, setBrandColor] = useState('#f43f5e') 
  const [chartMode, setChartMode] = useState('default')
  const [cookieMode, setCookieMode] = useState('simplified')

  const tabs = ['Account', 'Profile', 'Security', 'Appearance', 'Notifications', 'Billing', 'Integrations']

  return (
    <DashboardLayout title="System Settings">
      <div className="settings-view">
        
        {/* View Header */}
        <header className="view-head">
          <h2 className="view-title">Configuration Matrix</h2>
          <p className="view-sub">Manage your system protocols and personal identity.</p>
        </header>

        {/* Tab Navigation */}
        <nav className="tab-nav">
          {tabs.map(tab => (
            <button 
              key={tab}
              className={`tab-link ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Content Area */}
        <main className="settings-content">
          <AnimatePresence mode="wait">
            
            {/* ----------------- APPEARANCE ----------------- */}
            {activeTab === 'Appearance' && (
              <motion.div key="appearance" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Appearance</h3>
                  <p className="section-p">Customize the visual identity of your dashboard interface.</p>
                </div>
                
                <div className="rows-container">
                  <div className="settings-row">
                    <div className="row-info">
                      <h4 className="row-h4">Primary Accent Color</h4>
                      <p className="row-p">Select the core color for buttons, links, and active states.</p>
                    </div>
                    <div className="row-action">
                      <div className="color-tool">
                        <div className="color-swatch" style={{ background: brandColor }}></div>
                        <div className="hex-input-wrapper">
                          <span className="hex-hash">#</span>
                          <input type="text" value={brandColor.replace('#', '')} onChange={(e) => setBrandColor('#' + e.target.value)} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="settings-row align-start">
                    <div className="row-info">
                      <h4 className="row-h4">Data Visualization Style</h4>
                      <p className="row-p">Choose between detailed high-fidelity charts or minimal sparklines.</p>
                    </div>
                    <div className="row-action multi-cards">
                      <div className={`preview-card ${chartMode === 'default' ? 'active' : ''}`} onClick={() => setChartMode('default')}>
                        <div className="preview-media">
                          <div className="mock-window light">
                             <div className="mw-dot-row"><span className="dot-r"></span><span className="dot-y"></span><span className="dot-g"></span></div>
                             <div className="mw-content">
                                <div className="mw-skele-line"></div>
                                <svg width="100%" height="30" viewBox="0 0 100 30" preserveAspectRatio="none">
                                  <path d="M0,25 Q15,10 30,20 T60,5 T100,15 L100,30 L0,30 Z" fill="rgba(244, 63, 94, 0.1)" stroke="#f43f5e" strokeWidth="1.5"/>
                                </svg>
                             </div>
                          </div>
                          {chartMode === 'default' && <div className="check-badge"><Check size={16} /></div>}
                        </div>
                        <div className="preview-label"><h5>Complex</h5><p>Full diagnostics.</p></div>
                      </div>
                      
                      <div className={`preview-card ${chartMode === 'simplified' ? 'active' : ''}`} onClick={() => setChartMode('simplified')}>
                        <div className="preview-media">
                          <div className="mock-window light">
                             <div className="mw-dot-row"><span className="dot-r"></span><span className="dot-y"></span><span className="dot-g"></span></div>
                             <div className="mw-content">
                                <div className="mw-skele-line narrower"></div>
                                <div className="mw-lines">
                                   <div className="l-bar"></div><div className="l-bar"></div><div className="l-bar"></div>
                                </div>
                             </div>
                          </div>
                          {chartMode === 'simplified' && <div className="check-badge"><Check size={16} /></div>}
                        </div>
                        <div className="preview-label"><h5>Minimal</h5><p>Core metrics only.</p></div>
                      </div>
                    </div>
                  </div>

                  <div className="settings-row">
                    <div className="row-info">
                      <h4 className="row-h4">Interface Language</h4>
                      <p className="row-p">Global language settings for all admin matrix modules.</p>
                    </div>
                    <div className="row-action">
                      <div className="custom-select">
                        <img src="https://flagcdn.com/w40/gb.png" alt="UK" className="flag-img" />
                        <select className="ui-select"><option>English (UK)</option><option>English (US)</option><option>French (FR)</option></select>
                        <ChevronDown size={16} className="chevron-icon" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- PROFILE ----------------- */}
            {activeTab === 'Profile' && (
              <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Public Identity Protocol</h3>
                  <p className="section-p">Your official identifier across the EventSphere grid.</p>
                </div>
                
                <div className="profile-upload-zone">
                   <div className="avatar-preview">
                      {profile.firstName.charAt(0)}
                   </div>
                   <div className="upload-meta">
                      <h5>Profile Image</h5>
                      <p>Recommended: 400x400px. JPG, PNG or WEBP.</p>
                      <div className="upload-btns">
                        <button className="btn-outline-indigo"><Upload size={14}/> Upload New</button>
                        <button className="btn-link-danger">Remove Image</button>
                      </div>
                   </div>
                </div>

                <div className="settings-grid">
                  <div className="input-box">
                    <label>First Name</label>
                    <input name="firstName" value={profile.firstName} onChange={handleInputChange} className="ui-input" />
                  </div>
                  <div className="input-box">
                    <label>Last Name</label>
                    <input name="lastName" value={profile.lastName} onChange={handleInputChange} className="ui-input" />
                  </div>
                  <div className="input-box">
                    <label>Email Address</label>
                    <input name="email" value={profile.email} onChange={handleInputChange} className="ui-input" />
                  </div>
                  <div className="input-box">
                    <label>Phone Number</label>
                    <input name="phone" value={profile.phone} onChange={handleInputChange} className="ui-input" />
                  </div>
                  <div className="input-box full">
                    <label>Company / Organization</label>
                    <input name="company" value={profile.company} onChange={handleInputChange} className="ui-input" />
                  </div>
                  <div className="input-box full">
                    <label>Short Biography</label>
                    <textarea name="bio" value={profile.bio} onChange={handleInputChange} rows="4" className="ui-input"></textarea>
                  </div>
                </div>
                <div className="action-footer">
                  {saveStatus === 'success' && <p className="status-msg success"><CheckCircle2 size={16}/> Protocol Updated Successfully</p>}
                  {saveStatus === 'error' && <p className="status-msg error"><XCircle size={16}/> Update Failed. Try again.</p>}
                  <button 
                    className="btn-save-primary" 
                    onClick={handleSave} 
                    disabled={saveStatus === 'saving'}
                  >
                    {saveStatus === 'saving' ? 'Processing...' : 'Commit Changes'}
                  </button>
                </div>
              </motion.div>
            )}

            {/* ----------------- SECURITY ----------------- */}
            {activeTab === 'Security' && (
              <motion.div key="security" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Security Systems</h3>
                  <p className="section-p">Manage your authentication barriers and session integrity.</p>
                </div>
                <div className="rows-container">
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Password Hash</h4>
                       <p className="row-p">Last rotated 94 days ago. We recommend quarterly intervals.</p>
                     </div>
                     <div className="row-action"><button className="btn-outline-indigo"><Key size={16}/> Update Cipher</button></div>
                  </div>
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Two-Factor Handshake</h4>
                       <p className="row-p">Add an additional layer of verification to your account.</p>
                     </div>
                     <div className="row-action"><button className="btn-save-primary">Initialize 2FA</button></div>
                  </div>
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Active Sessions</h4>
                       <p className="row-p">Currently active on 3 devices: Zurich, London, New York.</p>
                     </div>
                     <div className="row-action"><button className="btn-link-danger"><LogOut size={16}/> Revoke All Nodes</button></div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- NOTIFICATIONS ----------------- */}
            {activeTab === 'Notifications' && (
              <motion.div key="notifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Telemetry Subscriptions</h3>
                  <p className="section-p">Control the flow of automated alerts and report logs.</p>
                </div>
                <div className="rows-container">
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Critical Event Pings</h4>
                       <p className="row-p">Instant alerts for venue bookings and RSVP spikes.</p>
                     </div>
                     <div className="row-action justify-f-end">
                       <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                     </div>
                  </div>
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Weekly Digest</h4>
                       <p className="row-p">Consolidated report of all milestone progress.</p>
                     </div>
                     <div className="row-action justify-f-end">
                       <label className="toggle-switch"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                     </div>
                  </div>
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Protocol Updates</h4>
                       <p className="row-p">Notifications about new system features and tools.</p>
                     </div>
                     <div className="row-action justify-f-end">
                       <label className="toggle-switch"><input type="checkbox" /><span className="slider"></span></label>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- BILLING ----------------- */}
            {activeTab === 'Billing' && (
              <motion.div key="billing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Resource Utilization</h3>
                  <p className="section-p">Monitoring your compute budget and tier allocations.</p>
                </div>
                
                <Card className="billing-box">
                  <div className="bb-header">
                     <div className="bb-tag">Elite Enterprise Tier</div>
                     <div className="bb-price">$149 / mo</div>
                  </div>
                  <div className="bb-body">
                    <p className="bb-p">Active subscription status: <strong>Operational</strong>. Next cycle: June 1, 2026.</p>
                    <div className="bar-track"><div className="bar-fill" style={{ width:'62%'}}></div></div>
                    <span className="usage-stats">Usage: 31k / 50k Operation Spikes</span>
                  </div>
                  <div className="bb-actions">
                     <button className="btn-outline-indigo">Modify Tier</button>
                     <button className="btn-link-danger">Cancel Plan</button>
                  </div>
                </Card>

                <div className="rows-container mt-10">
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Payment Method</h4>
                       <p className="row-p">MasterCard ending in 4092. Encrypted via Stripe.</p>
                     </div>
                     <div className="row-action"><button className="btn-outline-indigo"><CreditCard size={16}/> Edit Card</button></div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ----------------- INTEGRATIONS ----------------- */}
            {activeTab === 'Integrations' && (
              <motion.div key="integrations" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Foreign Node Handshakes</h3>
                  <p className="section-p">External protocols currently synchronized with your matrix.</p>
                </div>
                <div className="integrations-grid">
                  <Card className="integration-item">
                    <div className="int-top">
                      <div className="int-avatar google">G</div>
                      <span className="status-badge ok">Connected</span>
                    </div>
                    <h4 className="int-h4">Google Matrix</h4>
                    <p className="int-desc">Bi-directional calendar synchronization.</p>
                    <button className="btn-link-danger full-w mt-5">Disconnect</button>
                  </Card>
                  
                  <Card className="integration-item">
                    <div className="int-top">
                      <div className="int-avatar stripe">S</div>
                      <span className="status-badge ok">Connected</span>
                    </div>
                    <h4 className="int-h4">Stripe API</h4>
                    <p className="int-desc">Secure ledger extraction and auditing.</p>
                    <button className="btn-link-danger full-w mt-5">Disconnect</button>
                  </Card>

                  <Card className="integration-item">
                    <div className="int-top">
                      <div className="int-avatar discord">D</div>
                      <span className="status-badge none">Gapped</span>
                    </div>
                    <h4 className="int-h4">Discord Alerts</h4>
                    <p className="int-desc">Broadcasting event milestones to servers.</p>
                    <button className="btn-save-primary full-w mt-5"><Link2 size={16}/> Connect Node</button>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* ----------------- ACCOUNT ----------------- */}
            {activeTab === 'Account' && (
              <motion.div key="account" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="settings-section">
                <div className="section-head">
                  <h3 className="section-h3">Mainframe Administration</h3>
                  <p className="section-p">Absolute control over your entity's local data.</p>
                </div>
                <div className="rows-container">
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Asset Migration</h4>
                       <p className="row-p">Export all itinerary and manifest data to a JSON package.</p>
                     </div>
                     <div className="row-action"><button className="btn-outline-indigo">Export Matrix</button></div>
                  </div>
                  <div className="settings-row">
                     <div className="row-info">
                       <h4 className="row-h4">Entity Termination</h4>
                       <p className="row-p">Permanently scrub all records from the EventSphere grid. This cannot be undone.</p>
                     </div>
                     <div className="row-action"><button className="btn-outline-danger"><XCircle size={16}/> Delete Account</button></div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

      <style jsx>{`
        .settings-view { display: flex; flex-direction: column; gap: 4rem; color: #1a1a1a; max-width: 1200px; }
        
        .view-head { display: flex; flex-direction: column; gap: 8px; padding-bottom: 0.5rem; }
        .view-title { font-family: var(--font-heading); font-size: 3.5rem; font-weight: 900; margin: 0; letter-spacing: -0.05em; color: #1e293b; }
        .view-sub { font-size: 1.25rem; color: #64748b; font-weight: 600; margin: 0; }

        /* Navigation */
        .tab-nav { display: flex; gap: 2.5rem; border-bottom: 1px solid rgba(244, 63, 94, 0.1); margin-bottom: 1rem; padding-left: 0.5rem; }
        .tab-link { background: transparent; border: none; padding: 0 0 1.25rem 0; font-size: 1rem; font-weight: 700; color: #94a3b8; cursor: pointer; position: relative; transition: 0.3s var(--transition-smooth); }
        .tab-link:hover { color: #f43f5e; }
        .tab-link.active { color: #f43f5e; }
        .tab-link.active::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 3px; background: #f43f5e; border-radius: 99px; box-shadow: 0 2px 10px rgba(244, 63, 94, 0.3); }

        .settings-content { padding-top: 2rem; }
        .section-head { margin-bottom: 3.5rem; border-left: 4px solid #f43f5e; padding-left: 1.5rem; }
        .section-h3 { font-size: 1.75rem; font-weight: 900; margin: 0 0 6px; letter-spacing: -0.02em; color: #1e293b; }
        .section-p { font-size: 1.1rem; color: #64748b; margin: 0; font-weight: 600; }

        .rows-container { display: flex; flex-direction: column; gap: 1rem; }
        .settings-row { display: flex; align-items: center; justify-content: space-between; padding: 2.5rem; border-radius: 24px; background: rgba(255, 255, 255, 0.4); border: 1px solid rgba(255, 255, 255, 0.6); backdrop-filter: blur(8px); gap: 4rem; transition: 0.3s var(--transition-smooth); }
        .settings-row:hover { background: rgba(255, 255, 255, 0.7); transform: translateY(-2px); border-color: rgba(99, 102, 241, 0.2); }
        .settings-row.align-start { align-items: flex-start; }
        .row-info { flex: 1; min-width: 0; }
        .row-h4 { font-size: 1.15rem; font-weight: 800; margin: 0 0 6px; color: #1e293b; }
        .row-p { font-size: 0.95rem; color: #64748b; margin: 0; line-height: 1.6; font-weight: 600; }

        .row-action { display: flex; align-items: center; }
        .justify-f-end { justify-content: flex-end; }
        .multi-cards { flex: 2; gap: 1.5rem; flex-wrap: wrap; }

        /* Appearance Tools */
        .color-tool { display: flex; align-items: center; gap: 1.5rem; background: #fff; padding: 10px 20px; border-radius: 16px; border: 1px solid #eef2ff; box-shadow: 0 4px 15px rgba(0,0,0,0.03); }
        .color-swatch { width: 44px; height: 44px; border-radius: 12px; border: 1px solid rgba(0,0,0,0.05); box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); }
        .hex-input-wrapper { display: flex; align-items: center; }
        .hex-hash { color: #94a3b8; font-weight: 800; margin-right: 6px; font-size: 1.1rem; }
        .hex-input-wrapper input { border: none; outline: none; background: transparent; font-family: monospace; font-size: 1.1rem; font-weight: 800; color: #1e293b; width: 90px; text-transform: uppercase; }

        .custom-select { display: flex; align-items: center; background: #fff; border: 1px solid #eef2ff; border-radius: 14px; padding: 12px 20px; min-width: 220px; position: relative; box-shadow: 0 4px 15px rgba(0,0,0,0.03); transition: 0.3s; }
        .custom-select:hover { border-color: var(--accent-indigo); }
        .flag-img { width: 24px; border-radius: 4px; margin-right: 14px; }
        .ui-select { flex: 1; border: none; background: transparent; outline: none; font-weight: 800; font-size: 1rem; color: #1e293b; appearance: none; cursor: pointer; }
        .chevron-icon { color: #94a3b8; pointer-events: none; }

        .preview-card { width: 260px; cursor: pointer; display: flex; flex-direction: column; gap: 14px; }
        .preview-media { height: 160px; background: #f8fafc; border-radius: 20px; border: 2px solid transparent; transition: 0.4s var(--transition-smooth); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; padding: 1.25rem; }
        .preview-card:hover .preview-media { border-color: rgba(244, 63, 94, 0.3); transform: translateY(-5px); }
        .preview-card.active .preview-media { border-color: #f43f5e; background: #fef2f2; box-shadow: 0 15px 35px rgba(244, 63, 94, 0.08); }
        .preview-label h5 { font-size: 1.05rem; font-weight: 800; margin: 0 0 4px; color: #1e293b; }
        .preview-label p { font-size: 0.9rem; color: #64748b; margin: 0; font-weight: 600; }
        .check-badge { position: absolute; bottom: 12px; right: 12px; background: #f43f5e; color: #fff; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 15px rgba(244, 63, 94, 0.4); border: 2px solid #fff; }

        .mock-window.light { width: 100%; height: 100%; background: #fff; border: 1px solid #eef2ff; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.06); display: flex; flex-direction: column; overflow: hidden; }
        .mw-dot-row { padding: 8px 12px; display: flex; gap: 6px; border-bottom: 1px solid #f8fafc; background: #fbfbfe; }
        .mw-dot-row span { width: 6px; height: 6px; border-radius: 50%; }
        .mw-content { flex: 1; padding: 12px; display: flex; flex-direction: column; gap: 10px; justify-content: center; }
        .mw-skele-line { height: 8px; background: #f1f5f9; border-radius: 100px; width: 65%; }
        .mw-lines { display: flex; gap: 6px; }
        .l-bar { flex: 1; height: 16px; background: #f8fafc; border-radius: 4px; }

        /* Profile Section */
        .profile-upload-zone { display: flex; align-items: center; gap: 3rem; padding-bottom: 4rem; border-bottom: 1px solid rgba(244, 63, 94, 0.1); margin-bottom: 4rem; }
        .avatar-preview { width: 110px; height: 110px; border-radius: 32px; background: linear-gradient(135deg, #fef2f2, #fff1f2); color: #f43f5e; border: 2px solid #fff; display: flex; align-items: center; justify-content: center; font-size: 3rem; font-weight: 900; box-shadow: 0 15px 40px rgba(244, 63, 94, 0.15); }
        .upload-meta h5 { font-size: 1.25rem; font-weight: 900; margin: 0 0 6px; color: #1e293b; }
        .upload-meta p { font-size: 1rem; color: #94a3b8; font-weight: 600; margin: 0 0 1.5rem; }
        .upload-btns { display: flex; gap: 2rem; align-items: center; }

        .settings-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .input-box { display: flex; flex-direction: column; gap: 10px; }
        .full { grid-column: 1 / -1; }
        .input-box label { font-size: 0.8rem; font-weight: 900; text-transform: uppercase; color: #94a3b8; letter-spacing: 0.1em; padding-left: 4px; }
        .ui-input { width: 100%; border: 1.5px solid #eef2ff; background: rgba(255, 255, 255, 0.8); border-radius: 16px; padding: 16px 20px; font-family: inherit; font-size: 1rem; font-weight: 600; color: #1e293b; transition: 0.3s; box-sizing: border-box; }
        .ui-input:focus { background: #fff; border-color: #f43f5e; outline: none; box-shadow: 0 0 0 5px rgba(244, 63, 94, 0.08); }

        .action-footer { margin-top: 4rem; display: flex; justify-content: flex-end; padding-top: 2rem; border-top: 1px solid rgba(244, 63, 94, 0.1); }
        .btn-save-primary { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none; padding: 16px 48px; border-radius: 18px; font-weight: 800; font-size: 1rem; cursor: pointer; box-shadow: 0 10px 30px rgba(244, 63, 94, 0.3); transition: 0.4s var(--transition-smooth); display: flex; align-items: center; gap: 12px; }
        .btn-save-primary:hover { opacity: 0.9; transform: translateY(-4px); box-shadow: 0 20px 50px rgba(244, 63, 94, 0.45); }

        /* Billing Box */
        :global(.billing-box) { padding: 3rem !important; background: rgba(255, 255, 255, 0.6) !important; backdrop-filter: blur(12px) !important; border: 1.5px solid rgba(255, 255, 255, 0.8) !important; border-radius: 32px !important; box-shadow: 0 20px 50px rgba(0,0,0,0.04) !important; }
        .bb-header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 2.5rem; border-bottom: 1px solid rgba(244, 63, 94, 0.1); margin-bottom: 2.5rem; }
        .bb-tag { font-size: 1.5rem; font-weight: 900; color: #1e293b; }
        .bb-price { font-size: 1.75rem; font-weight: 900; color: #f43f5e; }
        .bb-p { font-size: 1.1rem; color: #64748b; margin-bottom: 2.5rem; font-weight: 600; line-height: 1.6; }
        .bar-track { height: 14px; background: rgba(244, 63, 94, 0.05); border-radius: 100px; margin-bottom: 16px; overflow: hidden; border: 1px solid rgba(244, 63, 94, 0.1); }
        .bar-fill { height: 100%; background: linear-gradient(90deg, #f43f5e, #8b5cf6); border-radius: 100px; box-shadow: 0 0 20px rgba(244, 63, 94, 0.4); }
        .usage-stats { font-size: 0.9rem; font-weight: 900; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.1em; }
        .bb-actions { margin-top: 3rem; display: flex; gap: 2rem; align-items: center; }

        /* Integrations */
        .integrations-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; }
        :global(.integration-item) { padding: 2.5rem !important; background: rgba(255, 255, 255, 0.5) !important; backdrop-filter: blur(10px) !important; border: 1.5px solid rgba(255, 255, 255, 0.7) !important; border-radius: 32px !important; display: flex !important; flex-direction: column !important; align-items: flex-start !important; cursor: pointer !important; transition: 0.4s var(--transition-smooth) !important; }
        :global(.integration-item:hover) { transform: translateY(-8px); background: #fff !important; border-color: rgba(99, 102, 241, 0.2) !important; box-shadow: 0 25px 60px rgba(0,0,0,0.05) !important; }
        .int-top { display: flex; justify-content: space-between; width: 100%; align-items: center; margin-bottom: 2rem; }
        .int-avatar { width: 64px; height: 64px; border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 1.75rem; font-weight: 900; color: #fff; box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        .int-avatar.google { background: linear-gradient(135deg, #4285f4, #34a853); }
        .int-avatar.stripe { background: linear-gradient(135deg, #635bff, #00d4ff); }
        .int-avatar.discord { background: linear-gradient(135deg, #5865f2, #7289da); }
        .status-badge { font-size: 0.75rem; font-weight: 900; text-transform: uppercase; padding: 6px 14px; border-radius: 100px; letter-spacing: 0.05em; }
        .status-badge.ok { background: #f0fdf4; color: #10b981; border: 1.5px solid #d1fae5; }
        .status-badge.none { background: #f1f5f9; color: #94a3b8; border: 1.5px solid #e2e8f0; }
        .int-h4 { font-size: 1.35rem; font-weight: 900; margin: 0 0 6px; color: #1e293b; }
        .int-desc { font-size: 1rem; color: #64748b; margin: 0; line-height: 1.5; font-weight: 600; }

        /* Custom UI Elements */
        .btn-outline-indigo { background: rgba(255,255,255,0.8); border: 1.5px solid rgba(244, 63, 94, 0.1); color: #f43f5e; padding: 12px 24px; border-radius: 14px; font-weight: 800; font-size: 0.95rem; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: 0.3s var(--transition-smooth); }
        .btn-outline-indigo:hover { background: #fff; border-color: #f43f5e; transform: translateY(-2px); box-shadow: 0 5px 15px rgba(244, 63, 94, 0.1); }
        .btn-outline-danger { background: #fff; border: 1.5px solid #fee2e2; color: #ef4444; padding: 14px 28px; border-radius: 16px; font-weight: 800; font-size: 1rem; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: 0.3s; }
        .btn-outline-danger:hover { background: #fef2f2; border-color: #ef4444; transform: translateY(-2px); }
        .btn-link-danger { background: transparent; border: none; color: #ef4444; font-weight: 800; font-size: 1rem; cursor: pointer; transition: 0.2s; }
        .btn-link-danger:hover { opacity: 0.8; text-decoration: none; }

        /* Toggle Switches */
        .toggle-switch { position: relative; display: inline-block; width: 60px; height: 32px; }
        .toggle-switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0,0,0,0.05); border: 1.5px solid rgba(0,0,0,0.05); transition: .4s var(--transition-smooth); border-radius: 34px; }
        .slider:before { position: absolute; content: ""; height: 24px; width: 24px; left: 3px; bottom: 2px; background-color: #fff; transition: .4s var(--transition-smooth); border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        input:checked + .slider { background-color: #f43f5e; border-color: #f43f5e; }
        input:checked + .slider:before { transform: translateX(28px); }

        .mt-10 { margin-top: 5rem; }
        .mt-5 { margin-top: 2rem; }
        .full-w { width: 100%; justify-content: center; }

        .status-msg { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 0.95rem; margin-right: 2rem; }
        .status-msg.success { color: #10b981; }
        .status-msg.error { color: #ef4444; }

        @media (max-width: 1100px) {
           .settings-grid { grid-template-columns: 1fr; }
           .preview-card { width: 100%; }
        }
        @media (max-width: 900px) {
           .settings-row { flex-direction: column; gap: 2rem; align-items: flex-start; padding: 2rem; }
           .row-action { justify-content: flex-start; width: 100%; }
           .view-title { font-size: 2.75rem; }
        }

      `}</style>
    </DashboardLayout>
  )
}
