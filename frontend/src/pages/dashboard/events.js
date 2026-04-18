// Yuvraj Singh Goraya #300206199
import DashboardLayout from '../../components/DashboardLayout'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import axios from 'axios'
import { Plus, Edit2, Trash2, X, MapPin, Search, Ticket, Users, Calendar as CalIcon, Settings2, LayoutGrid, List as ListIcon, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react'

const Card = ({ children, className = '', ...props }) => (
  <div className={`light-card ${className}`} {...props}>
    {children}
  </div>
)

export default function EventsPage() {
  const [events, setEvents] = useState([])
  const [activeTab, setActiveTab] = useState('Active')
  
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)

  const [formData, setFormData] = useState({ 
    title: '', description: '', date: '', location: '', guests_count: 0 
  })

  const visuals = [
    { cat: 'Outdoor & Adventure', img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600', progress: 65, left: 115, price: '$40', color: 'pink' },
    { cat: 'Food & Culinary', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600', progress: 60, left: 120, price: '$45', color: 'purple' },
    { cat: 'Music', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600', progress: 70, left: 55, price: '$60', color: 'indigo' },
    { cat: 'Fashion', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600', progress: 100, left: 0, price: '$30', color: 'pink' },
    { cat: 'Art & Design', img: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600', progress: 85, left: 20, price: '$20', color: 'fuchsia' },
    { cat: 'Technology', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600', progress: 55, left: 85, price: '$80', color: 'purple' }
  ]

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      
      const response = await axios.get('http://localhost:8000/events/', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEvents(response.data)
    } catch (err) {
      console.error('Event retrieval failed', err)
    }
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      if (isEditMode && selectedEvent) {
        await axios.put(`http://localhost:8000/events/${selectedEvent.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } else {
        await axios.post('http://localhost:8000/events', formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      setShowCreateModal(false)
      setIsEditMode(false)
      setIsPanelOpen(false)
      setFormData({ title: '', description: '', date: '', location: '', guests_count: 0 })
      fetchEvents()
      if (isEditMode) setSelectedEvent(null)
    } catch (err) {
      console.error('Modification failure', err)
    }
  }

  const deleteEvent = async (id) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:8000/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setIsPanelOpen(false)
      setSelectedEvent(null)
      fetchEvents()
    } catch (err) {
      console.error('Data erasure failure', err)
    }
  }

  const openSlidePanel = (event, vis) => {
    setSelectedEvent({ ...event, _vis: vis })
    setIsPanelOpen(true)
  }

  const openCreateModal = () => {
    setIsEditMode(false)
    setFormData({ title: '', description: '', date: '', location: '', guests_count: 0 })
    setShowCreateModal(true)
  }

  const openEditModal = () => {
    if (!selectedEvent) return
    setIsEditMode(true)
    setFormData({
      title: selectedEvent.title,
      description: selectedEvent.description || '',
      date: selectedEvent.date.split('T')[0],
      location: selectedEvent.location || '',
      guests_count: selectedEvent.guests_count || 0
    })
    setShowCreateModal(true)
  }

  return (
    <DashboardLayout title="Event Management">
      <div className="events-view">
        
        {/* Breadcrumb & Title */}
        <div className="view-header">
          <p className="breadcrumb">Dashboard / <span className="current">Events</span></p>
          <h2 className="view-h2">Managed Events</h2>
        </div>

        {/* Action & Filter Bar */}
        <div className="filter-bar">
          <div className="tabs">
            {['Active', 'Draft', 'Past'].map(tab => {
              const count = events.filter(e => {
                const isPast = new Date(e.date) < new Date() || e.status === 'Completed'
                if (tab === 'Active') return !isPast && e.status !== 'Planning'
                if (tab === 'Draft') return e.status === 'Planning'
                if (tab === 'Past') return isPast
                return true
              }).length
              
              return (
                <button 
                  key={tab} 
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab} <span className="tab-count">({count})</span>
                </button>
              )
            })}
          </div>

          <div className="actions">
            <div className="search-box">
              <Search size={16} color="#94a3b8" />
              <input type="text" placeholder="Search event, location, etc" />
            </div>
            
            <button className="icon-btn-light"><Settings2 size={16} /></button>
            
            <select className="select-light">
              <option>All Category</option>
              <option>Technology</option>
              <option>Music</option>
            </select>
 
            <div className="view-toggles">
              <button className="gv-btn"><LayoutGrid size={16} /></button>
              <button className="gv-btn active"><ListIcon size={16} /></button>
            </div>
          </div>
        </div>

        <div className="creation-row">
            <Link href="/dashboard/events/create" style={{ textDecoration: 'none' }}>
              <button className="btn-primary-indigo">
                <Plus size={18} /> Add New Event
              </button>
            </Link>
        </div>

        {/* List Data Grid */}
        <div className="events-list">
          {events
            .filter(e => {
              const isPast = new Date(e.date) < new Date() || e.status === 'Completed'
              if (activeTab === 'Active') return !isPast && e.status !== 'Planning'
              if (activeTab === 'Draft') return e.status === 'Planning'
              if (activeTab === 'Past') return isPast
              return true
            })
            .length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><ImageIcon size={48} /></div>
              <h4>No {activeTab} Records</h4>
              <p>Initialize or adjust your records to begin tracking.</p>
            </div>
          ) : (
            events
              .filter(e => {
                const isPast = new Date(e.date) < new Date() || e.status === 'Completed'
                if (activeTab === 'Active') return !isPast && e.status !== 'Planning'
                if (activeTab === 'Draft') return e.status === 'Planning'
                if (activeTab === 'Past') return isPast
                return true
              })
              .map((ev, i) => {
              const vis = visuals[i % visuals.length]
              const taskProgress = ev.tasks?.length > 0 
                ? (ev.tasks.filter(t => t.completed).length / ev.tasks.length) * 100 
                : 0
              
              return (
                  <Link key={ev.id} href={`/dashboard/events/${ev.id}`} style={{ textDecoration: 'none' }}>
                    <Card className="list-card">
                      <div className="card-media">
                        <img src={vis.img} alt={ev.title} className="thumb" />
                      </div>
                      
                      <div className="card-info">
                        <span className={`cat-badge cat-${vis.color}`}>{vis.cat}</span>
                        <h4 className="title">{ev.title}</h4>
                        <p className="description">{ev.description || 'Embark on an interactive adventure...'}</p>
                      </div>

                      <div className="card-meta">
                        <div className="meta-row"><MapPin size={14} /> <span>{ev.location}</span></div>
                        <div className="meta-row"><CalIcon size={14} /> <span>{new Date(ev.date).toLocaleDateString()}</span></div>
                      </div>

                      <div className="card-progress">
                        <div className="progress-track">
                          <div className={`progress-fill fill-${vis.color}`} style={{ width: `${taskProgress}%` }}></div>
                        </div>
                        <p className="progress-label"><strong>{Math.round(taskProgress)}%</strong> Tasks Completed</p>
                      </div>

                      <div className="card-inventory">
                        <div className={`inv-box inv-${vis.color}`}><Users size={18} /></div>
                        <div className="inv-info">
                          <strong>{ev.guests?.length || 0}</strong>
                          <span>Guests</span>
                        </div>
                      </div>

                      <div className="card-pricing">
                        <div className={`price-tag price-${vis.color}`}>
                          {ev.status === 'Completed' ? 'Closed' : ev.status}
                        </div>
                      </div>
                    </Card>
                  </Link>
              )
            })
          )}
        </div>
        
        {/* Pagination */}
        {events.length > 0 && (
          <div className="pagination">
            <span className="pagination-info">
              Showing <strong>{
                events.filter(e => {
                  const isPast = new Date(e.date) < new Date() || e.status === 'Completed'
                  if (activeTab === 'Active') return !isPast && e.status !== 'Planning'
                  if (activeTab === 'Draft') return e.status === 'Planning'
                  if (activeTab === 'Past') return isPast
                  return true
                }).length
              }</strong> out of <strong>{events.length}</strong> total records
            </span>
            <div className="pagination-controls">
              <button className="control-btn"><ChevronLeft size={16}/></button>
              <button className="page-btn active">1</button>
            </div>
          </div>
        )}
      </div>

      {/* Slide-Out Details Panel (Light Card HUD) */}
      <AnimatePresence>
        {isPanelOpen && selectedEvent && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="modal-backdrop-light" onClick={() => setIsPanelOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="side-panel-light"
            >
              <button className="panel-close-btn" onClick={() => setIsPanelOpen(false)}><X size={20} /></button>
              
              <div className="panel-hero">
                <img src={selectedEvent._vis.img} alt="Hero" className="panel-img" />
                <div className="panel-badge-overlay">
                  <span className={`badge-pill cat-${selectedEvent._vis.color}`}>{selectedEvent._vis.cat}</span>
                </div>
              </div>

              <div className="panel-content">
                <h2 className="panel-h2">{selectedEvent.title}</h2>
                
                <div className="panel-meta-grid">
                  <div className="panel-item">
                    <span className="panel-label">Date & Time</span>
                    <p className="panel-val"><CalIcon size={14} color="#6366f1"/> {new Date(selectedEvent.date).toLocaleDateString()}</p>
                  </div>
                  <div className="panel-item">
                    <span className="panel-label">Location</span>
                    <p className="panel-val"><MapPin size={14} color="#6366f1"/> {selectedEvent.location}</p>
                  </div>
                  <div className="panel-item">
                    <span className="panel-label">Registrations</span>
                    <p className="panel-val">{selectedEvent.guests_count || 0} Guests</p>
                  </div>
                  <div className="panel-item">
                    <span className="panel-label">Pricing</span>
                    <p className="panel-val">{selectedEvent._vis.price}</p>
                  </div>
                </div>

                <div className="panel-divider"></div>

                <div className="panel-section">
                  <span className="panel-label">Event Description</span>
                  <p className="panel-p">{selectedEvent.description || "No description provided for this event logistics plan."}</p>
                </div>

                <div className="panel-section">
                   <div className="progress-track">
                      <div className={`progress-fill fill-${selectedEvent._vis.color}`} style={{ width: `${selectedEvent._vis.progress}%` }}></div>
                   </div>
                   <div className="progress-footer">
                     <span>{selectedEvent._vis.progress}% Sold</span>
                     <span>{selectedEvent._vis.left} Left</span>
                   </div>
                </div>

                <div className="panel-actions">
                  <button className="btn-edit-light" onClick={openEditModal}><Edit2 size={16} /> Edit Logistics</button>
                  <button className="btn-delete-light" onClick={() => deleteEvent(selectedEvent.id)}><Trash2 size={16} /> Delete</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Premium Create/Edit Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="modal-portal">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="modal-backdrop-light" onClick={() => setShowCreateModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="modal-card-light"
            >
              <div className="modal-header">
                <div>
                  <h3 className="modal-h3">{isEditMode ? 'Edit Event' : 'New Event'}</h3>
                  <p className="modal-sub">Define the architecture of your upcoming milestone.</p>
                </div>
                <button className="modal-close-btn" onClick={() => setShowCreateModal(false)}><X size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-group">
                  <label>Event Title</label>
                  <input name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g. VIP Tech Summit 2026" required className="modal-input" />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Date</label>
                    <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="modal-input" />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input name="location" value={formData.location} onChange={handleInputChange} placeholder="e.g. Grand Hall, Zurich" required className="modal-input" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Guests</label>
                  <input type="number" name="guests_count" value={formData.guests_count} onChange={handleInputChange} placeholder="500" className="modal-input" />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} rows="4" placeholder="Brief event summary..." className="modal-input"></textarea>
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowCreateModal(false)}>Cancel</button>
                  <button type="submit" className="btn-submit-primary">{isEditMode ? 'Save Changes' : 'Create Event'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx>{`
        /* View Layout */
        .events-view { display: flex; flex-direction: column; gap: 2rem; color: #1a1a1a; }
        
        .view-header { display: flex; flex-direction: column; gap: 6px; }
        .breadcrumb { font-size: 0.75rem; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; }
        .current { color: #6366f1; }
        .view-h2 { font-size: 2.25rem; font-weight: 800; color: #1a1a1a; margin: 0; letter-spacing: -0.03em; }

        /* Filter Bar */
        .filter-bar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
        .tabs { display: flex; gap: 0.5rem; background: #f1f5f9; padding: 4px; border-radius: 9999px; }
        .tab-btn {
          background: transparent; border: none; padding: 8px 18px; border-radius: 9999px; font-weight: 700; font-size: 0.85rem; color: #64748b; cursor: pointer; transition: 0.3s;
        }
        .tab-btn.active { background: #fff; color: #6366f1; box-shadow: 0 4px 10px rgba(0,0,0,0.04); }
        .tab-count { font-size: 0.7rem; opacity: 0.6; margin-left: 4px; }

        .actions { display: flex; align-items: center; gap: 0.75rem; }
        .search-box { display: flex; align-items: center; gap: 10px; background: #fff; border: 1px solid #eef2ff; padding: 8px 16px; border-radius: 100px; width: 260px; box-shadow: 0 2px 10px rgba(0,0,0,0.01); }
        .search-box input { border: none; outline: none; background: transparent; width: 100%; font-size: 0.85rem; font-weight: 600; color: #1a1a1a; }
        
        .icon-btn-light { width: 40px; height: 40px; border-radius: 12px; border: 1px solid #eef2ff; background: #fff; color: #64748b; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s; }
        .select-light { border: 1px solid #eef2ff; background: #fff; padding: 8px 16px; border-radius: 100px; font-size: 0.85rem; font-weight: 700; color: #1a1a1a; outline: none; cursor: pointer; }
        
        .view-toggles { display: flex; background: #f1f5f9; padding: 4px; border-radius: 100px; gap: 4px; }
        .gv-btn { width: 32px; height: 32px; border: none; background: transparent; border-radius: 50%; color: #94a3b8; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s; }
        .gv-btn.active { background: #fff; color: #6366f1; box-shadow: 0 2px 6px rgba(0,0,0,0.03); }

        .creation-row { display: flex; justify-content: flex-end; }
        .btn-primary-indigo { background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none; padding: 12px 24px; border-radius: 100px; font-weight: 700; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 15px rgba(244, 63, 94, 0.2); }
        .btn-primary-indigo:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(244, 63, 94, 0.3); opacity: 0.9; }

        /* List Cards */
        .events-list { display: flex; flex-direction: column; gap: 1rem; }
        :global(.list-card) {
          background: #fff !important; padding: 1rem 1.5rem !important; border-radius: 20px !important; border: 1px solid #eef2ff !important; display: flex !important; align-items: center !important; gap: 2rem !important; transition: 0.3s !important; cursor: pointer !important; box-shadow: 0 4px 20px rgba(0,0,0,0.02) !important;
        }
        :global(.list-card:hover) { transform: translateX(8px) !important; border-color: #6366f144 !important; box-shadow: 0 10px 40px rgba(99, 102, 241, 0.05) !important; }
        
        .card-media { width: 120px; height: 80px; border-radius: 12px; overflow: hidden; flex-shrink: 0; }
        .thumb { width: 100%; height: 100%; object-fit: cover; }
        
        .card-info { flex: 1.5; min-width: 0; }
        .cat-badge { font-size: 0.6rem; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 6px; display: inline-block; margin-bottom: 8px; border: 1px solid transparent; }
        .cat-pink { background: #fdf2f8; color: #db2777; border-color: #fbcfe8; }
        .cat-purple { background: #faf5ff; color: #7e22ce; border-color: #e9d5ff; }
        .cat-indigo { background: #f5f3ff; color: #4338ca; border-color: #ddd6fe; }
        .cat-fuchsia { background: #fdf4ff; color: #a21caf; border-color: #f5d0fe; }

        .title { font-size: 1.15rem; font-weight: 800; color: #1a1a1a; margin: 0 0 6px; }
        .description { font-size: 0.85rem; color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin: 0; }

        .card-meta { flex: 0.8; display: flex; flex-direction: column; gap: 8px; }
        .meta-row { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: #64748b; font-weight: 600; }
        
        .card-progress { flex: 1; }
        .progress-track { width: 100%; height: 6px; background: #f1f5f9; border-radius: 100px; overflow: hidden; margin-bottom: 8px; }
        .progress-fill { height: 100%; border-radius: 100px; }
        .fill-pink { background: #db2777; } .fill-purple { background: #7e22ce; } .fill-indigo { background: #6366f1; } .fill-fuchsia { background: #a21caf; }
        .progress-label { font-size: 0.75rem; color: #64748b; margin: 0; }
        .progress-label strong { color: #1a1a1a; }

        .card-inventory { flex: 0.5; display: flex; align-items: center; gap: 12px; }
        .inv-box { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .inv-pink { background: #fdf2f8; color: #db2777; } .inv-purple { background: #faf5ff; color: #7e22ce; } .inv-indigo { background: #f5f3ff; color: #4338ca; } .inv-fuchsia { background: #fdf4ff; color: #a21caf; }
        .inv-info { display: flex; flex-direction: column; }
        .inv-info strong { font-size: 1.1rem; color: #1a1a1a; }
        .inv-info span { font-size: 0.65rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; }

        .price-tag { font-size: 1.15rem; font-weight: 900; color: #1a1a1a; padding: 10px 20px; background: #f8fafc; border-radius: 12px; border: 1px solid #f1f5f9; }

        /* Pagination Area */
        .pagination { display: flex; justify-content: space-between; align-items: center; margin-top: 2rem; border-top: 1px solid #eef2ff; padding-top: 2rem; }
        .pagination-info { font-size: 0.85rem; color: #64748b; font-weight: 600; display: flex; align-items: center; gap: 8px; }
        .pagination-select { border: 1px solid #eef2ff; color: #1a1a1a; border-radius: 6px; padding: 4px 8px; font-weight: 700; }
        
        .pagination-controls { display: flex; gap: 6px; align-items: center; }
        .page-btn { width: 36px; height: 36px; border-radius: 10px; border: 1px solid transparent; background: transparent; font-weight: 700; color: #64748b; cursor: pointer; transition: 0.2s; }
        .page-btn.active { background: #6366f1; color: #fff; box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2); }
        .control-btn { width: 36px; height: 36px; border-radius: 10px; border: 1px solid #f1f5f9; background: #fff; color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; }

        .panel-close-btn:hover { color: #ef4444; background: #fef2f2; transform: rotate(90deg); }
        
        .panel-hero { height: 320px; position: relative; overflow: hidden; }
        .panel-img { width: 100%; height: 100%; object-fit: cover; }
        .panel-badge-overlay { position: absolute; bottom: 2rem; left: 2rem; }
        .badge-pill { padding: 8px 16px; border-radius: 10px; font-weight: 800; font-size: 0.75rem; text-transform: uppercase; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

        .panel-content { padding: 2.5rem; display: flex; flex-direction: column; gap: 2rem; }
        .panel-h2 { font-size: 2.25rem; font-weight: 800; color: #1a1a1a; margin: 0; letter-spacing: -0.04em; line-height: 1.2; }
        
        .panel-meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
        .panel-label { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: #94a3b8; letter-spacing: 0.05em; display: block; margin-bottom: 6px; }
        .panel-val { font-size: 1.1rem; font-weight: 700; color: #1a1a1a; margin: 0; display: flex; align-items: center; gap: 10px; }
        
        .panel-divider { height: 1px; background: #f1f5f9; width: 100%; }
        .panel-p { font-size: 1rem; color: #64748b; line-height: 1.7; margin: 0; }
        .progress-footer { display: flex; justify-content: space-between; font-size: 0.85rem; color: #64748b; font-weight: 700; margin-top: 8px; }

        .panel-actions { display: flex; gap: 1rem; margin-top: 1rem; }
        .btn-edit-light { flex: 2; padding: 14px; border-radius: 12px; background: #6366f1; color: #fff; border: none; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; transition: 0.3s; }
        .btn-delete-light { flex: 1; padding: 14px; border-radius: 12px; background: #fff; color: #ef4444; border: 1px solid #fee2e2; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; transition: 0.3s; }
        .btn-edit-light:hover { background: #4f46e5; transform: translateY(-2px); }
        .btn-delete-light:hover { background: #fef2f2; border-color: #ef4444; }

        /* Modal Card Light */
        .modal-portal { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 3000; }
        .modal-card-light { width: 620px; background: #fff; border-radius: 2rem; padding: 3rem; box-shadow: 0 40px 100px rgba(0,0,0,0.1); position: relative; }
        .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2.5rem; }
        .modal-h3 { font-size: 1.75rem; font-weight: 800; color: #1a1a1a; margin: 0 0 4px 0; }
        .modal-sub { font-size: 1rem; color: #64748b; margin: 0; }
        .modal-close-btn { background: #f8fafc; border: 1px solid #f1f5f9; width: 44px; height: 44px; border-radius: 50%; color: #94a3b8; cursor: pointer; display: flex; align-items: center; justify-content: center; }

        .modal-form { display: flex; flex-direction: column; gap: 1.5rem; }
        .form-row { display: flex; gap: 1.5rem; }
        .form-group { display: flex; flex-direction: column; gap: 8px; flex: 1; }
        .form-group label { font-size: 0.8rem; font-weight: 800; text-transform: uppercase; color: #64748b; padding-left: 4px; }
        .modal-input { width: 100%; border: 1px solid #eef2ff; background: #f8fafc; border-radius: 14px; padding: 14px 20px; font-family: inherit; font-size: 1rem; color: #1a1a1a; transition: 0.23s; box-sizing: border-box;}
        .modal-input:focus { background: #fff; border-color: #f43f5e; outline: none; box-shadow: 0 0 0 4px rgba(244, 63, 94, 0.1); }
        
        .modal-actions { display: flex; justify-content: flex-end; gap: 1rem; padding-top: 1.5rem; margin-top: 1rem; border-top: 1px solid #f8fafc; }
        .btn-cancel { padding: 14px 28px; border-radius: 12px; background: #fff; border: 1px solid #f1f5f9; color: #64748b; font-weight: 700; cursor: pointer; }
        .btn-submit-primary { padding: 14px 36px; border-radius: 12px; background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%); color: #fff; border: none; font-weight: 700; cursor: pointer; box-shadow: 0 4px 15px rgba(244, 63, 94, 0.2); transition: 0.3s; }
        .btn-submit-primary:hover { opacity: 0.9; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(244, 63, 94, 0.3); }

        .empty-state { text-align: center; padding: 6rem 1rem; }
        .empty-icon { width: 100px; height: 100px; background: #f8fafc; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #cbd5e1; margin-bottom: 2rem; }
      `}</style>
    </DashboardLayout>
  )
}
