import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'
import DashboardLayout from '../../../components/DashboardLayout'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronDown, 
  X,
  PlusCircle
} from 'lucide-react'

export default function CreateEventPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    location: '',
    category: 'Social',
    status: 'Planning',
    budget: '',
    description: '',
    notes: ''
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/auth')
    }
  }, [router])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const eventData = {
        title: formData.name,
        description: formData.description || '',
        date: `${formData.date}T${formData.time || '00:00:00'}`,
        location: formData.location || '',
        status: formData.status || 'Upcoming'
      }

      await axios.post('http://localhost:8000/events/', eventData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      router.push('/dashboard/events')
    } catch (err) {
      console.error('Event creation failed:', err)
      alert(err.response?.data?.detail || 'Failed to create event. Please ensure all required fields are filled.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout title="Create New Event">
      <div className="creation-view">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="form-container"
        >
          <div className="form-head">
            <h1 className="form-h1">Create New Event</h1>
          </div>

          <form onSubmit={handleSubmit} className="event-form">
            
            {/* Row 1: Event Name */}
            <div className="form-group full">
              <label className="form-label">Event Name *</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Summer Gala" 
                required 
                className="form-input" 
              />
            </div>

            {/* Row 2: Date & Time */}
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

            {/* Row 3: Location */}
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

            {/* Row 4: Category & Status */}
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
                    <option>Planning</option>
                    <option>Confirmed</option>
                    <option>Completed</option>
                  </select>
                  <ChevronDown size={18} className="select-icon" />
                </div>
              </div>
            </div>

            {/* Row 5: Budget */}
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

            {/* Row 6: Description */}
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

            {/* Row 7: Notes */}
            <div className="form-group full">
              <label className="form-label">Notes</label>
              <textarea 
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3" 
                placeholder="Additional notes..." 
                className="form-input textarea"
              ></textarea>
            </div>

            {/* Submit Row */}
            <div className="form-actions">
              <button type="submit" className="btn-create-submit" disabled={loading}>
                {loading ? 'Creating...' : <><PlusCircle size={20} /> Create Event</>}
              </button>
              <button 
                type="button" 
                className="btn-cancel-ghost" 
                onClick={() => router.push('/dashboard')}
              >
                Cancel
              </button>
            </div>

          </form>
        </motion.div>

      </div>

      <style jsx>{`
        .creation-view {
          display: flex;
          justify-content: center;
          padding-top: 2rem;
          min-height: 100vh;
          background: #fbfbfe;
        }

        .form-container {
          background: #ffffff;
          width: 100%;
          max-width: 800px;
          border-radius: 2rem;
          padding: 4rem;
          border: 1px solid #f1f5f9;
          box-shadow: 0 20px 80px rgba(0, 0, 0, 0.02);
        }

        .form-head {
          margin-bottom: 3.5rem;
        }

        .form-h1 {
          font-family: 'Playfair Display', serif;
          font-size: 2.75rem;
          font-weight: 800;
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
          display: contents; /* Grid context */
        }

        .form-label {
          font-size: 0.9rem;
          font-weight: 700;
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

        .form-input::placeholder {
          color: #94a3b8;
        }

        .form-input:focus {
          border-color: #f43f5e;
          outline: none;
          box-shadow: 0 0 0 4px rgba(244, 63, 94, 0.05);
          background: #fff;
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
          font-weight: 600;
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

        .btn-create-submit {
          background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%);
          color: #fff;
          border: none;
          padding: 14px 34px;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1rem;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 8px 25px rgba(244, 63, 94, 0.25);
        }

        .btn-create-submit:hover {
          opacity: 0.9;
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(244, 63, 94, 0.35);
        }

        .btn-cancel-ghost {
          background: #fff;
          color: #64748b;
          border: 1px solid #f1f5f9;
          padding: 14px 28px;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: 0.23s;
        }

        .btn-cancel-ghost:hover {
          background: #f8fafc;
          border-color: #e2e8f0;
          color: #1a1a1a;
        }

        @media (max-width: 768px) {
          .form-container {
            padding: 2.5rem;
            border-radius: 0;
          }
          .form-h1 {
            font-size: 2.2rem;
          }
          .event-form {
            display: flex;
            flex-direction: column;
          }
          .form-actions {
            flex-direction: column;
            width: 100%;
          }
          .btn-create-submit, .btn-cancel-ghost {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </DashboardLayout>
  )
}
