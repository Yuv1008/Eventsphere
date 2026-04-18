import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'
import DashboardLayout from '../../../components/DashboardLayout'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  Edit3, 
  Trash2, 
  Clock, 
  MapPin, 
  Tag, 
  DollarSign, 
  Plus, 
  Check, 
  X,
  UserPlus,
  CheckCircle2,
  MoreVertical,
  PlusCircle,
  Calendar,
  AlertCircle
} from 'lucide-react'

export default function EventDetailPage() {
  const router = useRouter()
  const { id } = router.query
  
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // UI States
  const [isAddingGuest, setIsAddingGuest] = useState(false)
  const [isAddingTask, setIsAddingTask] = useState(false)
  
  // Form States
  const [guestForm, setGuestForm] = useState({ name: '', email: '' })
  const [taskForm, setTaskForm] = useState({ title: '', priority: 'Medium' })
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    if (id) {
      fetchEventDetail()
    }
  }, [id])

  const fetchEventDetail = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!isNaN(id)) {
        const response = await axios.get(`http://localhost:8000/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = response.data
        setEvent({
          ...data,
          guests: data.guests || [],
          tasks: data.tasks || []
        })
      }
      setLoading(false)
    } catch (err) {
      console.error('Event fetch failed', err)
      setError('Could not load event details')
      setLoading(false)
    }
  }

  // --- ACTIONS ---


  const handleDeleteEvent = async () => {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) return
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:8000/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      router.push('/dashboard')
    } catch (err) {
      console.error('Event deletion failed', err)
      alert('Failed to delete event')
    }
  }

  const handleAddGuest = async (e) => {
    e.preventDefault()
    if (!guestForm.name) return
    setActionLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(`http://localhost:8000/events/${id}/guests`, guestForm, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEvent(prev => ({ ...prev, guests: [...prev.guests, response.data] }))
      setGuestForm({ name: '', email: '' })
      setIsAddingGuest(false)
    } catch (err) {
      console.error('Guest addition failed', err)
    } finally {
      setActionLoading(false)
    }
  }

  const handleAddTask = async (e) => {
    e.preventDefault()
    if (!taskForm.title) return
    setActionLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(`http://localhost:8000/events/${id}/tasks`, {
        ...taskForm,
        completed: 0
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEvent(prev => ({ ...prev, tasks: [...prev.tasks, response.data] }))
      setTaskForm({ title: '', priority: 'Medium' })
      setIsAddingTask(false)
    } catch (err) {
      console.error('Task addition failed', err)
    } finally {
      setActionLoading(false)
    }
  }

  const toggleTask = async (taskId, currentStatus) => {
    try {
      const token = localStorage.getItem('token')
      const newStatus = currentStatus ? 0 : 1
      await axios.put(`http://localhost:8000/tasks/${taskId}?completed=${newStatus}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEvent(prev => ({
        ...prev,
        tasks: prev.tasks.map(t => t.id === taskId ? { ...t, completed: newStatus } : t)
      }))
    } catch (err) {
      console.error('Task toggle failed', err)
    }
  }

  const deleteTask = async (taskId) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:8000/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEvent(prev => ({
        ...prev,
        tasks: prev.tasks.filter(t => t.id !== taskId)
      }))
    } catch (err) {
      console.error('Task deletion failed', err)
    }
  }

  const deleteGuest = async (guestId) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:8000/guests/${guestId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEvent(prev => ({
        ...prev,
        guests: prev.guests.filter(g => g.id !== guestId)
      }))
    } catch (err) {
      console.error('Guest removal failed', err)
    }
  }

  if (loading) return (
    <DashboardLayout title="Loading...">
      <div className="status-screen">
        <div className="spinner"></div>
        <p>Fetching event intelligence...</p>
      </div>
    </DashboardLayout>
  )

  if (error || !event) return (
    <DashboardLayout title="Not Found">
      <div className="status-screen">
        <AlertCircle size={48} color="#f43f5e" />
        <h2>{error || 'Event sequence not found'}</h2>
        <Link href="/dashboard" className="btn-secondary">Return to Command Center</Link>
      </div>
    </DashboardLayout>
  )

  const priorityColors = {
    High: '#f43f5e',
    Medium: '#f59e0b',
    Low: '#10b981'
  }

  return (
    <DashboardLayout title={event.title}>
      <div className="detail-view">
        
        {/* Back Link */}
        <Link href="/dashboard" className="back-link">
          <ChevronLeft size={18} />
          <span>Back</span>
        </Link>

        {/* Header Card */}
        <div className="header-card premium-glass">
          <div className="header-top-border"></div>
          <div className="header-content">
            <div className="header-main">
              <div className="title-row">
                <h1 className="event-title">{event.title}</h1>
                <span className={`status-badge ${event.status.toLowerCase()}`}>{event.status}</span>
              </div>
              <div className="meta-row">
                <div className="meta-item"><Calendar size={16} /> {new Date(event.date).toLocaleDateString()}</div>
                <div className="meta-item"><Clock size={16} /> {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                <div className="meta-item"><MapPin size={16} /> {event.location}</div>
                {event.budget && <div className="meta-item"><DollarSign size={16} /> {event.budget}</div>}
              </div>
              <p className="description">{event.description}</p>
            </div>
            <div className="header-actions">
              <Link href={`/dashboard/events/edit/${id}`} style={{ textDecoration: 'none' }}>
                <button className="btn-secondary-glow"><Edit3 size={16} /> Edit</button>
              </Link>
              <button className="btn-danger-glow" onClick={handleDeleteEvent}><Trash2 size={16} /> Delete</button>
            </div>
          </div>
        </div>

        {/* Grid Content */}
        <div className="content-grid">
          
          {/* Guests Section */}
          <div className="card guest-card premium-glass">
            <div className="card-header">
              <h3>Guests ({event.guests.length})</h3>
              {!isAddingGuest ? (
                <button className="btn-plus" onClick={() => setIsAddingGuest(true)}><Plus size={18} /> Add</button>
              ) : (
                <button className="btn-cancel-small" onClick={() => setIsAddingGuest(false)}><X size={16} /> Cancel</button>
              )}
            </div>

            <AnimatePresence>
              {isAddingGuest && (
                <motion.form 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="inline-add-form"
                  onSubmit={handleAddGuest}
                >
                  <div className="input-group">
                    <input 
                      placeholder="Guest name *" 
                      className="form-input-compact" 
                      value={guestForm.name}
                      onChange={(e) => setGuestForm({...guestForm, name: e.target.value})}
                      required 
                    />
                    <input 
                      placeholder="Email (optional)" 
                      className="form-input-compact" 
                      value={guestForm.email}
                      onChange={(e) => setGuestForm({...guestForm, email: e.target.value})}
                    />
                    <button type="submit" className="btn-form-add" disabled={actionLoading}>
                      <Plus size={16} /> Add
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="list-container">
              {event.guests.length === 0 && !isAddingGuest && <p className="empty-state">No guests invited yet.</p>}
              {event.guests.map(guest => (
                <div key={guest.id} className="list-item guest-item">
                  <div className="item-info">
                    <p className="item-name">{guest.name}</p>
                    <p className="item-sub">{guest.email || 'No email provided'}</p>
                  </div>
                  <div className="item-actions">
                    <div className="status-pill">{guest.status} <ChevronLeft size={14} style={{ transform: 'rotate(-90deg)' }} /></div>
                    <button className="btn-icon-delete" onClick={() => deleteGuest(guest.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks Section */}
          <div className="card task-card premium-glass">
            <div className="card-header">
              <h3>Tasks ({event.tasks.filter(t => t.completed).length}/{event.tasks.length})</h3>
              {!isAddingTask ? (
                <button className="btn-plus" onClick={() => setIsAddingTask(true)}><Plus size={18} /> Add</button>
              ) : (
                <button className="btn-cancel-small" onClick={() => setIsAddingTask(false)}><X size={16} /> Cancel</button>
              )}
            </div>

            <AnimatePresence>
              {isAddingTask && (
                <motion.form 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="inline-add-form"
                  onSubmit={handleAddTask}
                >
                  <div className="input-group">
                    <input 
                      placeholder="Task name *" 
                      className="form-input-compact flex-grow" 
                      value={taskForm.title}
                      onChange={(e) => setTaskForm({...taskForm, title: e.target.value})}
                      required 
                    />
                    <select 
                      className="form-select-compact"
                      value={taskForm.priority}
                      onChange={(e) => setTaskForm({...taskForm, priority: e.target.value})}
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                    <button type="submit" className="btn-form-add" disabled={actionLoading}>
                      <Plus size={16} /> Add
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="list-container">
              {event.tasks.length === 0 && !isAddingTask && <p className="empty-state">No tasks created yet.</p>}
              {event.tasks.map(task => (
                <div key={task.id} className="list-item task-item">
                  <div className="task-content">
                    <button 
                      className={`task-checkbox-round ${task.completed ? 'checked' : ''}`}
                      onClick={() => toggleTask(task.id, task.completed)}
                    >
                      {task.completed && <Check size={14} />}
                    </button>
                    <div className="priority-dot" style={{ background: priorityColors[task.priority] || '#94a3b8' }}></div>
                    <span className={`task-title ${task.completed ? 'completed' : ''}`}>
                      {task.title}
                    </span>
                  </div>
                  <button className="btn-icon-delete" onClick={() => deleteTask(task.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <style jsx>{`
        .detail-view { display: flex; flex-direction: column; gap: 1.5rem; padding: 1rem 0; }
        
        .back-link {
          display: flex; align-items: center; gap: 6px;
          color: #64748b; font-weight: 700; text-decoration: none;
          font-size: 0.9rem; transition: 0.2s;
        }
        .back-link:hover { color: var(--primary); transform: translateX(-4px); }

        .premium-glass {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(244, 63, 94, 0.08);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.02);
        }

        /* Header Card */
        .header-card { border-radius: 28px; overflow: hidden; position: relative; }
        .header-top-border { height: 6px; background: linear-gradient(90deg, #f43f5e, #8b5cf6); }
        .header-content { padding: 3rem; display: flex; justify-content: space-between; align-items: flex-start; gap: 2rem; }
        
        .title-row { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 1.25rem; }
        .event-title { font-family: 'var(--font-heading)'; font-size: 3rem; font-weight: 900; margin: 0; letter-spacing: -0.05em; color: #1e293b; }
        .status-badge {
          background: #eefdf7; color: #10b981; font-size: 0.75rem; 
          font-weight: 800; padding: 6px 16px; border-radius: 9999px;
          text-transform: capitalize;
        }
        .status-badge.upcoming { background: #eff6ff; color: #3b82f6; }
        .status-badge.in { background: #fff7ed; color: #f97316; }

        .meta-row { display: flex; flex-wrap: wrap; gap: 2rem; margin-bottom: 2rem; }
        .meta-item { display: flex; align-items: center; gap: 10px; color: #64748b; font-weight: 600; font-size: 1rem; }
        
        .description { font-size: 1.15rem; color: #64748b; line-height: 1.7; margin: 0; max-width: 900px; font-weight: 500; }

        .header-actions { display: flex; gap: 1rem; }
        .btn-secondary-glow {
          background: #fff; border: 1px solid #f1f5f9; color: #1e293b;
          padding: 12px 28px; border-radius: 14px; font-weight: 700; cursor: pointer;
          display: flex; align-items: center; gap: 10px; transition: 0.3s;
        }
        .btn-secondary-glow:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0,0,0,0.05); }
        
        .btn-danger-glow {
          background: #fff; border: 1px solid #fee2e2; color: #ef4444;
          padding: 12px 28px; border-radius: 14px; font-weight: 700; cursor: pointer;
          display: flex; align-items: center; gap: 10px; transition: 0.3s;
        }
        .btn-danger-glow:hover { background: #fef2f2; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(239, 68, 68, 0.1); }

        /* Grid Content */
        .content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; }
        .card { border-radius: 28px; padding: 2.5rem; }
        .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; }
        .card-header h3 { font-size: 1.5rem; font-weight: 800; margin: 0; letter-spacing: -0.02em; }
        
        .btn-plus {
          background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none;
          padding: 10px 24px; border-radius: 12px; font-weight: 800;
          display: flex; align-items: center; gap: 8px; cursor: pointer; transition: 0.3s;
          box-shadow: 0 8px 20px rgba(244, 63, 94, 0.2);
        }
        .btn-plus:hover { transform: translateY(-2px); opacity: 0.9; }

        .btn-cancel-small {
          background: #f1f5f9; color: #64748b; border: none; padding: 10px 20px; border-radius: 12px;
          font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px;
        }

        /* Inline Forms */
        .inline-add-form { overflow: hidden; margin-bottom: 2rem; }
        .input-group { display: flex; gap: 10px; background: #fff; padding: 8px; border-radius: 16px; border: 1px solid #f1f5f9; }
        .form-input-compact { flex: 1; border: none; background: transparent; padding: 10px 15px; font-size: 0.95rem; font-weight: 500; outline: none; }
        .form-select-compact { border: none; background: #f8fafc; padding: 8px 15px; border-radius: 10px; font-weight: 600; color: #64748b; outline: none; }
        .btn-form-add { background: #f43f5e; color: #fff; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 6px; }

        .list-container { display: flex; flex-direction: column; gap: 1.25rem; }
        .list-item { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; background: rgba(255, 255, 255, 0.5); border-radius: 20px; border: 1px solid rgba(244, 63, 94, 0.05); }
        .empty-state { text-align: center; color: #94a3b8; padding: 2rem 0; font-weight: 500; font-style: italic; }

        .item-info .item-name { font-size: 1.1rem; font-weight: 700; margin: 0 0 4px; color: #1e293b; }
        .item-info .item-sub { font-size: 0.9rem; color: #64748b; margin: 0; font-weight: 500; }
        
        .item-actions { display: flex; align-items: center; gap: 1.25rem; }
        .status-pill { background: #fff; border: 1px solid #f1f5f9; padding: 8px 16px; border-radius: 12px; font-size: 0.85rem; font-weight: 700; color: #64748b; display: flex; align-items: center; gap: 8px; cursor: pointer; }
        
        .btn-icon-delete { background: transparent; border: none; color: #94a3b8; cursor: pointer; display: flex; align-items: center; padding: 8px; border-radius: 10px; transition: 0.2s; }
        .btn-icon-delete:hover { background: #fef2f2; color: #ef4444; }

        /* Task Specifics */
        .task-content { display: flex; align-items: center; gap: 1.25rem; flex: 1; }
        .task-checkbox-round {
          width: 28px; height: 28px; border-radius: 50%; border: 2px solid #e2e8f0;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: 0.2s; background: #fff; color: #fff; flex-shrink: 0;
        }
        .task-checkbox-round.checked { background: #10b981; border-color: #10b981; }
        .priority-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .task-title { font-size: 1.05rem; font-weight: 600; color: #1e293b; transition: 0.3s; }
        .task-title.completed { color: #94a3b8; text-decoration: line-through; opacity: 0.7; }


        .status-screen { height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.5rem; text-align: center; }
        .spinner { width: 40px; height: 40px; border: 4px solid #f1f5f9; border-top-color: #f43f5e; border-radius: 50%; animation: spin 1s infinite linear; }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 1100px) {
          .content-grid { grid-template-columns: 1fr; }
          .header-content { flex-direction: column; }
          .header-actions { width: 100%; }
          .header-actions button { flex: 1; }
        }
      `}</style>
    </DashboardLayout>
  )
}
