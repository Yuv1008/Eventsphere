import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'
import DashboardLayout from '../../../../components/DashboardLayout'
import { motion } from 'framer-motion'
import { 
  Save, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronDown, 
  ChevronLeft,
  Loader2,
  Trash2
} from 'lucide-react'

export default function EditEventPage() {
  const router = useRouter()
  const { id } = router.query
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    location: '',
    category: 'Social',
    status: 'Upcoming',
    budget: '',
    description: '',
    notes: ''
  })

  const [loading, setLoading] = useState(true)
  const [saveLoading, setSaveLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!router.isReady) return

    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/auth')
      return
    }

    if (id && !isNaN(id)) {
      fetchEventData()
    }
  }, [id, router.isReady])

  const fetchEventData = async () => {
    if (!id || isNaN(id)) return
    
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/auth')
        return
      }

      const response = await axios.get(`http://localhost:8000/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = response.data
      
      // Split date and time from the ISO string
      const fullDate = new Date(data.date)
      const dateStr = fullDate.toISOString().split('T')[0]
      const timeStr = fullDate.toTimeString().slice(0, 5)

      setFormData({
        name: data.title || '',
        date: dateStr,
        time: timeStr,
        location: data.location || '',
        category: data.category || 'Social',
        status: data.status || 'Upcoming',
        budget: data.budget || '',
        description: data.description || '',
        notes: data.notes || ''
      })
      setLoading(false)
    } catch (err) {
      console.error('Failed to fetch event data:', err)
      if (err.response?.status === 401) {
        setError('Your session has expired. Please log in again.')
        router.push('/auth')
      } else {
        setError('Could not load event data. Please verify the event ID.')
      }
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaveLoading(true)
    try {
      const token = localStorage.getItem('token')
      const eventData = {
        title: formData.name,
        description: formData.description || '',
        date: `${formData.date}T${formData.time || '00:00:00'}`,
        location: formData.location || '',
        status: formData.status || 'Upcoming'
      }

      await axios.put(`http://localhost:8000/events/${id}`, eventData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      router.push(`/dashboard/events/${id}`)
    } catch (err) {
      console.error('Event update failed:', err)
      alert(err.response?.data?.detail || 'Failed to update event.')
    } finally {
      setSaveLoading(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout title="Loading Event...">
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="animate-spin text-rose-500" size={48} />
        </div>
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout title="Error">
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <p className="text-red-500 font-bold text-xl">{error}</p>
          <button onClick={() => router.back()} className="px-6 py-2 bg-slate-200 rounded-lg">Go Back</button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title={`Edit Event: ${formData.name}`}>
      <div className="edit-view">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="form-container"
        >
          <div className="form-head">
            <button className="btn-back" onClick={() => router.back()}>
              <ChevronLeft size={18} /> Back
            </button>
            <h1 className="form-h1">Edit Event</h1>
          </div>

          <form onSubmit={handleSubmit} className="event-form">
            
            <div className="form-group full">
              <label className="form-label">Event Name *</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
                className="form-input" 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Date *</label>
                <div className="input-with-icon">
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required 
                    className="form-input" 
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <div className="input-with-icon">
                  <input 
                    type="time" 
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="form-input" 
                  />
                </div>
              </div>
            </div>

            <div className="form-group full">
              <label className="form-label">Location</label>
              <input 
                type="text" 
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Venue name or address" 
                className="form-input" 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Category</label>
                <div className="select-wrapper">
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-input select"
                  >
                    <option>Social</option>
                    <option>Conference</option>
                    <option>Corporate</option>
                    <option>Birthday</option>
                    <option>Wedding</option>
                  </select>
                  <ChevronDown size={18} className="select-icon" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <div className="select-wrapper">
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="form-input select"
                  >
                    <option>Upcoming</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <ChevronDown size={18} className="select-icon" />
                </div>
              </div>
            </div>

            <div className="form-group full">
              <label className="form-label">Budget ($)</label>
              <input 
                type="number" 
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="0.00" 
                className="form-input" 
              />
            </div>

            <div className="form-group full">
              <label className="form-label">Description</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4" 
                placeholder="Describe your event..." 
                className="form-input textarea"
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-update-submit" disabled={saveLoading}>
                {saveLoading ? 'Updating...' : <><Save size={20} /> Save Changes</>}
              </button>
              <button 
                type="button" 
                className="btn-cancel-ghost" 
                onClick={() => router.back()}
              >
                Cancel
              </button>
            </div>

          </form>
        </motion.div>

      </div>

      <style jsx>{`
        .edit-view {
          display: flex;
          justify-content: center;
          padding-top: 2rem;
          min-height: 100vh;
          background: transparent;
        }

        .form-container {
          background: #ffffff;
          width: 100%;
          max-width: 800px;
          border-radius: 2rem;
          padding: 3rem 4rem;
          border: 1px solid #f1f5f9;
          box-shadow: 0 20px 80px rgba(0, 0, 0, 0.02);
        }

        .form-head {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .btn-back {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #64748b;
          font-weight: 700;
          font-size: 0.9rem;
          background: none;
          border: none;
          cursor: pointer;
          width: fit-content;
          padding: 0;
          transition: 0.3s;
        }

        .btn-back:hover {
          color: #f43f5e;
          transform: translateX(-4px);
        }

        .form-h1 {
          font-family: var(--font-heading);
          font-size: 2.75rem;
          font-weight: 900;
          color: #1a1a1a;
          margin: 0;
          letter-spacing: -0.04em;
        }

        .event-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.75rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group.full {
          grid-column: 1 / -1;
        }

        .form-row {
          display: contents;
        }

        .form-label {
          font-size: 0.9rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-left: 2px;
        }

        .form-input {
          width: 100%;
          background: #ffffff;
          border: 1.5px solid #f1f5f9;
          border-radius: 12px;
          padding: 14px 20px;
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          color: #1a1a1a;
          transition: 0.25s;
          box-sizing: border-box;
        }

        .form-input:focus {
          border-color: #f43f5e;
          outline: none;
          box-shadow: 0 0 0 4px rgba(244, 63, 94, 0.05);
        }

        .textarea {
          resize: none;
          min-height: 120px;
        }

        .select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .select {
          appearance: none;
          padding-right: 45px;
          cursor: pointer;
          font-weight: 700;
        }

        .select-icon {
          position: absolute;
          right: 18px;
          color: #94a3b8;
          pointer-events: none;
        }

        .form-actions {
          grid-column: 1 / -1;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding-top: 2rem;
          border-top: 1px solid #f8fafc;
          margin-top: 1rem;
        }

        .btn-update-submit {
          background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%);
          color: #fff;
          border: none;
          padding: 14px 34px;
          border-radius: 14px;
          font-weight: 800;
          font-size: 1rem;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 8px 25px rgba(244, 63, 94, 0.25);
        }

        .btn-update-submit:hover {
          opacity: 0.9;
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(244, 63, 94, 0.4);
        }

        .btn-cancel-ghost {
          background: #fff;
          color: #64748b;
          border: 1px solid #f1f5f9;
          padding: 14px 28px;
          border-radius: 14px;
          font-weight: 800;
          font-size: 1rem;
          cursor: pointer;
          transition: 0.23s;
        }

        .btn-cancel-ghost:hover {
          background: #f1f5f9;
          color: #1a1a1a;
        }

        @media (max-width: 768px) {
          .form-container {
            padding: 2rem;
          }
          .event-form {
            display: flex;
            flex-direction: column;
          }
          .form-actions {
            flex-direction: column;
          }
          .btn-update-submit, .btn-cancel-ghost {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </DashboardLayout>
  )
}
