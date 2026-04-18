// Yuvraj Singh Goraya #300206199
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import DashboardLayout from '../../components/DashboardLayout'
import axios from 'axios'
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  Plus, 
  MapPin, 
  MoreVertical,
  ChevronRight,
  TrendingUp,
  Activity,
  DollarSign
} from 'lucide-react'

// --- REUSABLE COMPONENTS ---

const StatCard = ({ title, value, icon, iconBg, trend }) => (
  <div className="stat-card premium-glass glass-card-hover">
    <div className="stat-icon" style={{ backgroundColor: iconBg }}>
      {icon}
    </div>
    <div className="stat-info">
      <h3 className="stat-value">{value}</h3>
      <p className="stat-title">{title}</p>
      {trend && <span className="stat-trend">{trend}</span>}
    </div>
    <style jsx>{`
      .stat-card {
        padding: 1.75rem;
        border-radius: 24px;
        display: flex;
        align-items: center;
        gap: 1.25rem;
        position: relative;
        overflow: hidden;
      }
      .stat-icon {
        width: 52px; height: 52px;
        border-radius: 12px;
        display: flex; align-items: center; justify-content: center;
        color: #fff;
        box-shadow: 0 8px 16px rgba(0,0,0,0.1);
      }
      .stat-value { font-size: 1.75rem; font-weight: 800; margin: 0; color: #1a1a1a; letter-spacing: -0.02em; line-height: 1; }
      .stat-title { font-size: 0.85rem; color: #64748b; font-weight: 600; margin: 4px 0 0; }
      .stat-trend { font-size: 0.7rem; font-weight: 800; color: #10b981; background: #f0fdf4; padding: 2px 8px; border-radius: 6px; margin-top: 8px; display: inline-block; }
    `}</style>
  </div>
)

const EventCard = ({ id, title, category, date, time, location, guests, tasks, status, gradient, image }) => (
  <Link href={`/dashboard/events/${id}`} style={{ textDecoration: 'none' }}>
    <div className="event-card premium-glass glass-card-hover">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-img" />
        <div className="card-gradient-overlay" style={{ background: gradient, opacity: 0.4 }}></div>
        <span className={`event-status-pill ${status?.toLowerCase()}`}>{status}</span>
      </div>
      <div className="card-body">
        <div className="card-header">
          <span className="event-category">{category}</span>
        </div>
        <h3 className="event-title">{title}</h3>
        <div className="event-meta">
          <div className="meta-item">
            <Clock size={16} color="var(--accent-indigo)" /> 
            {new Date(date).toLocaleDateString()}
          </div>
          <div className="meta-item"><MapPin size={16} color="var(--accent-indigo)" /> {location}</div>
          <div className="meta-item"><Users size={16} color="var(--accent-indigo)" /> {Array.isArray(guests) ? guests.length : 0} guests</div>
          {Array.isArray(tasks) && tasks.length > 0 && (
            <div className="task-progress-mini">
              <div className="progress-label">
                <span>Tasks</span>
                <span>{tasks.filter(t => t.completed).length}/{tasks.length}</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${(tasks.filter(t => t.completed).length / tasks.length) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>
      <style jsx>{`
        .event-card {
          border-radius: 28px;
          overflow: hidden;
          height: 100%;
        }
        
        .card-image-wrapper { height: 180px; width: 100%; position: relative; overflow: hidden; }
        .card-img { width: 100%; height: 100%; object-fit: cover; transition: 0.8s var(--transition-smooth); }
        .card-gradient-overlay { position: absolute; inset: 0; }
        .event-status-pill { position: absolute; top: 1rem; right: 1rem; font-size: 0.65rem; font-weight: 800; padding: 6px 12px; border-radius: 100px; backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.3); text-transform: capitalize; }
        .event-status-pill.confirmed { background: rgba(16, 185, 129, 0.9); color: #fff; }
        .event-status-pill.planning { background: rgba(245, 158, 11, 0.9); color: #fff; }
        .event-status-pill.completed { background: rgba(100, 116, 139, 0.9); color: #fff; }
        .event-status-pill.upcoming { background: rgba(59, 130, 246, 0.9); color: #fff; }
        
        .card-body { padding: 1.75rem; }
        .card-header { margin-bottom: 0.75rem; }
        .event-category { font-size: 0.7rem; font-weight: 800; letter-spacing: 0.05em; color: var(--accent-indigo); text-transform: uppercase; }
        
        .event-title { font-size: 1.35rem; font-weight: 900; color: #1e293b; margin: 0 0 1.25rem; letter-spacing: -0.02em; line-height: 1.2; }
        .event-meta { display: flex; flex-direction: column; gap: 0.75rem; }
        .meta-item { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #64748b; font-weight: 600; }

        .task-progress-mini { margin-top: 8px; padding-top: 12px; border-top: 1px solid #f1f5f9; }
        .progress-label { display: flex; justify-content: space-between; font-size: 0.7rem; font-weight: 800; color: #94a3b8; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; }
        .progress-bar-bg { height: 6px; background: #f1f5f9; border-radius: 100px; overflow: hidden; }
        .progress-bar-fill { height: 100%; background: linear-gradient(90deg, #f43f5e, #8b5cf6); border-radius: 100px; transition: 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  </Link>
)

// --- MAIN PAGE ---

export default function Dashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState([
    { title: 'Total Events', value: '0', icon: <Calendar size={24} />, iconBg: '#6366f1', trend: '+12% this month' },
    { title: 'Upcoming', value: '0', icon: <Clock size={24} />, iconBg: '#f97316', trend: 'Next: Gala Dinner' },
    { title: 'Total Guests', value: '0', icon: <Users size={24} />, iconBg: '#10b981', trend: 'Active RSVPs' },
    { title: 'Tasks Finished', value: '0', icon: <CheckCircle size={24} />, iconBg: '#3b82f6', trend: 'Productivity' },
  ])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      
      const response = await axios.get('http://localhost:8000/events/', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = response.data
      setEvents(data)

      const total = data.length
      const upcoming = data.filter(e => new Date(e.date) >= new Date() && e.status !== 'Completed').length
      const guests = data.reduce((acc, e) => acc + (e.guests?.length || 0), 0)
      const tasksCompleted = data.reduce((acc, e) => acc + (e.tasks?.filter(t => t.completed)?.length || 0), 0)

      setStats([
        { title: 'Total Events', value: total.toString(), icon: <Calendar size={24} />, iconBg: 'var(--accent-indigo)', trend: '+12% this month' },
        { title: 'Upcoming', value: upcoming.toString(), icon: <Clock size={24} />, iconBg: 'var(--accent-amber)', trend: 'Next: Regional Meetup' },
        { title: 'Total Guests', value: guests.toString(), icon: <Users size={24} />, iconBg: 'var(--accent-emerald)', trend: 'High RSVP Rate' },
        { title: 'Tasks Finished', value: tasksCompleted.toString(), icon: <CheckCircle size={24} />, iconBg: 'var(--accent-blue)', trend: 'Overall Progress' },
      ])
      
      setLoading(false)
    } catch (err) {
      console.error('Data fetch failed', err)
      setLoading(false)
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('token')
        router.push('/auth')
      }
    }
  }

  const upcomingEvents = events
    .filter(e => new Date(e.date) >= new Date() && e.status !== 'Completed')
    .map((e, j) => ({
      ...e,
      id: e.id,
      image: `https://images.unsplash.com/photo-${1519225421980 + j}-715cb0215aed?w=800&auto=format&fit=crop`,
      gradient: j % 2 === 0 ? 'linear-gradient(135deg, #f43f5e, #8b5cf6)' : 'linear-gradient(135deg, #10b981, #3b82f6)'
    }))

  const pastEvents = events
    .filter(e => new Date(e.date) < new Date() || e.status === 'Completed')
    .map((e, j) => ({
      ...e,
      id: e.id,
      image: `https://images.unsplash.com/photo-${1551632811 + j}-561732d1e306?w=600&auto=format&fit=crop`,
      gradient: 'linear-gradient(135deg, #94a3b8, #64748b)'
    }))

  const plannerRates = [
    { id: 1, name: 'Apex Event Co.', rate: '$150/hr', trend: '+5%' },
    { id: 2, name: 'Luminate Designs', rate: '$120/hr', trend: '0%' },
    { id: 3, name: 'Oasis Planners', rate: '$180/hr', trend: '+12%' },
  ]

  return (
    <DashboardLayout title="Your Events">
      <div className="dashboard-view">
        
        {/* Welcome Header */}
        <header className="view-header">
          <div className="welcome-box">
            <h1 className="welcome-h1">Your Events</h1>
            <p className="welcome-p">Orchestrating your event universe with precision.</p>
          </div>
          <Link href="/dashboard/events/create" style={{ textDecoration: 'none' }}>
            <button className="btn-create-large">
              <Plus size={20} /> New Protocol
            </button>
          </Link>
        </header>

        {/* 1. Stat Grid */}
        <div className="grid-row stats-grid">
          {stats.map((s, idx) => (
            <StatCard key={idx} {...s} />
          ))}
        </div>

        {/* 2. Main Content Grid (Split 2:1) */}
        <div className="content-layout">
          
          <div className="main-col">
            <section className="section-group">
              <div className="section-header">
                <h2>Active Missions</h2>
              </div>
              <div className="grid-3">
                {upcomingEvents.map((ev, idx) => (
                  <EventCard key={idx} {...ev} />
                ))}
              </div>
            </section>

            <section className="section-group">
              <div className="section-header">
                <h2>Archived Manifests</h2>
              </div>
              <div className="grid-3">
                {pastEvents.map((ev, idx) => (
                  <EventCard key={idx} {...ev} />
                ))}
              </div>
            </section>
          </div>

          <aside className="side-col">
            {/* Preserved Component: Planner Rates Matrix */}
            <div className="side-card matrix-card premium-glass">
              <div className="card-head">
                <h3>Planner Matrix</h3>
                <DollarSign size={18} color="var(--accent-indigo)" />
              </div>
              <div className="matrix-list">
                {plannerRates.map(rate => (
                  <div key={rate.id} className="matrix-item">
                    <div className="m-info">
                      <p className="m-name">{rate.name}</p>
                      <p className="m-val">{rate.rate}</p>
                    </div>
                    <span className={`m-trend ${rate.trend.startsWith('+') ? 'up' : ''}`}>
                      {rate.trend}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Preserved Component: Rate Trajectory Graph */}
            <div className="side-card chart-card premium-glass">
              <div className="card-head">
                <h3>Trajectory</h3>
                <TrendingUp size={18} color="var(--accent-indigo)" />
              </div>
              <div className="chart-preview">
                <svg width="100%" height="80" viewBox="0 0 300 80">
                  <path 
                    d="M0,60 Q50,55 100,40 T200,45 T300,10" 
                    fill="none" 
                    stroke="#f43f5e" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                  />
                  <path 
                    d="M0,60 Q50,55 100,40 T200,45 T300,10 V80 H0 Z" 
                    fill="rgba(244, 63, 94, 0.05)" 
                  />
                </svg>
                <div className="chart-footer">
                  <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4 (Predicted)</span>
                </div>
              </div>
            </div>

            <div className="side-card quick-links premium-glass">
               <h3>Quick Node</h3>
               <button className="tool-row"><Plus size={16}/> New Budget</button>
               <button className="tool-row"><Plus size={16}/> Guest Matrix</button>
            </div>
          </aside>
        </div>

      </div>

      <style jsx>{`
        .dashboard-view { display: flex; flex-direction: column; gap: 4rem; }

        .view-header {
          display: flex; justify-content: space-between; align-items: flex-end;
          padding-bottom: 0.5rem;
        }
        .welcome-h1 { font-family: var(--font-heading); font-size: 4rem; font-weight: 900; margin: 0 0 0.5rem; color: #1e293b; letter-spacing: -0.05em; }
        .welcome-p { font-size: 1.15rem; color: #64748b; font-weight: 600; margin: 0; }

        .btn-create-large {
          background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%);
          color: #fff; border: none; padding: 16px 36px; border-radius: 16px;
          display: flex; align-items: center; gap: 12px; font-weight: 800; cursor: pointer; transition: 0.4s var(--transition-smooth);
          box-shadow: 0 10px 25px rgba(244, 63, 94, 0.25);
        }
        .btn-create-large:hover { transform: translateY(-4px); box-shadow: 0 20px 45px rgba(244, 63, 94, 0.4); opacity: 0.9; }

        .grid-row { display: grid; gap: 1.5rem; }
        .stats-grid { grid-template-columns: repeat(4, 1fr); }

        .content-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 2.5rem; align-items: start; }
        .main-col { display: flex; flex-direction: column; gap: 5rem; }
        .side-col { display: flex; flex-direction: column; gap: 1.5rem; position: sticky; top: 120px; }

        .section-header { margin-bottom: 2.5rem; border-left: 4px solid #f43f5e; padding-left: 1.5rem; }
        .section-header h2 { font-size: 1.75rem; font-weight: 900; color: #1e293b; letter-spacing: -0.03em; margin: 0; }

        .grid-3 { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }

        /* Side Cards */
        .side-card { border-radius: 28px; padding: 2rem; }
        .card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .card-head h3 { font-size: 1.1rem; font-weight: 900; color: #1e293b; margin: 0; }

        /* Matrix Styles */
        .matrix-list { display: flex; flex-direction: column; gap: 1.25rem; }
        .matrix-item { display: flex; justify-content: space-between; align-items: center; padding-bottom: 1.25rem; border-bottom: 1px solid rgba(241, 245, 249, 0.5); }
        .matrix-item:last-child { border-bottom: none; padding-bottom: 0; }
        .m-info .m-name { font-size: 1rem; font-weight: 800; margin: 0; color: #1e293b; }
        .m-info .m-val { font-size: 0.85rem; color: #64748b; margin: 4px 0 0; font-weight: 600; }
        .m-trend { font-size: 0.75rem; font-weight: 900; color: #94a3b8; padding: 4px 8px; border-radius: 6px; background: #f8fafc; }
        .m-trend.up { color: #10b981; background: #f0fdf4; }

        /* Chart Side-card Styles */
        .chart-footer { display: flex; justify-content: space-between; margin-top: 15px; font-size: 0.7rem; color: #94a3b8; font-weight: 800; }

        /* Tool Buttons */
        .quick-links h3 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.15em; color: #94a3b8; margin: 0 0 1.5rem; }
        .tool-row { width: 100%; text-align: left; background: rgba(255, 255, 255, 0.4); border: 1px solid rgba(241, 245, 249, 0.8); padding: 14px; border-radius: 14px; font-size: 0.95rem; font-weight: 700; color: #64748b; margin-bottom: 10px; cursor: pointer; transition: 0.3s var(--transition-smooth); display: flex; align-items: center; gap: 12px; }
        .tool-row:hover { background: #fff; color: #f43f5e; transform: translateX(5px); box-shadow: 0 4px 15px rgba(0,0,0,0.05); }

        @media (max-width: 1400px) {
          .content-layout { grid-template-columns: 1fr; }
          .side-col { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; position: static; }
        }
        @media (max-width: 1100px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .side-col { grid-template-columns: 1fr; }
        }
      `}</style>

    </DashboardLayout>
  )
}
