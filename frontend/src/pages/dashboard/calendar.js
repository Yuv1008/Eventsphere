// Yuvraj Singh Goraya #300206199
import DashboardLayout from '../../components/DashboardLayout'
import { useState, useMemo, useEffect } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export default function CalendarPage() {
  const router = useRouter()
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1))
  const [events, setEvents] = useState([])

  const currentMonthIdx = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const firstDayOfMonth = new Date(currentYear, currentMonthIdx, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonthIdx + 1, 0).getDate()
  
  const gridSlots = Array.from({ length: 42 }, (_, i) => {
    const dayNum = i - firstDayOfMonth + 1
    if (dayNum <= 0 || dayNum > daysInMonth) return null
    return dayNum
  })

  useEffect(() => {
    fetchCalendarEvents()
  }, [])

  const fetchCalendarEvents = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await axios.get('http://localhost:8000/events/', {
        headers: { Authorization: `Bearer ${token}` }
      })
      const transformed = response.data.map(e => {
        const d = new Date(e.date)
        return {
          id: e.id,
          day: d.getUTCDate(),
          month: d.getUTCMonth(),
          year: d.getUTCFullYear(),
          title: e.title,
          status: e.status ? e.status.toLowerCase() : 'upcoming'
        }
      })
      setEvents(transformed)
    } catch (err) {
      console.error('Calendar data fetch failed', err)
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('token')
        router.push('/auth')
      }
    }
  }

  const eventMap = useMemo(() => {
    return events.reduce((acc, ev) => {
      if (ev.month === currentMonthIdx && ev.year === currentYear) {
        if (!acc[ev.day]) acc[ev.day] = []
        acc[ev.day].push(ev)
      }
      return acc
    }, {})
  }, [events, currentMonthIdx, currentYear])

  const handlePrevMonth = () => setCurrentDate(new Date(currentYear, currentMonthIdx - 1, 1))
  const handleNextMonth = () => setCurrentDate(new Date(currentYear, currentMonthIdx + 1, 1))

  return (
    <DashboardLayout title="Calendar">
      <div className="calendar-page-wrapper">
        
        {/* Simple Header */}
        <header className="calendar-header">
          <h1 className="header-title">Calendar</h1>
          <Link href="/dashboard/events/create" style={{ textDecoration: 'none' }}>
            <button className="btn-primary-indigo">
              <Plus size={18} /> Add New Event
            </button>
          </Link>
        </header>

        {/* Calendar Grid Container */}
        <div className="calendar-container shadow-sm">
          
          {/* Navigation Sub-header */}
          <div className="calendar-nav">
            <button className="nav-btn" onClick={handlePrevMonth}><ChevronLeft size={20} /></button>
            <h2 className="current-month-display">{MONTH_NAMES[currentMonthIdx]} {currentYear}</h2>
            <button className="nav-btn" onClick={handleNextMonth}><ChevronRight size={20} /></button>
          </div>

          {/* Days Week Header */}
          <div className="days-names-grid">
            {daysOfWeek.map(day => (
              <div key={day} className="day-name">{day}</div>
            ))}
          </div>

          {/* Main Grid Slots */}
          <div className="calendar-grid">
            {gridSlots.map((day, idx) => {
              const dayEvents = (day && eventMap[day]) ? eventMap[day] : []
              const isToday = day === 7 && currentMonthIdx === 3 && currentYear === 2026 // Based on screenshot highlight
              
              return (
                <div key={idx} className={`grid-cell ${!day ? 'empty' : ''} ${isToday ? 'today' : ''}`}>
                  {day && (
                    <>
                      <span className="cell-number">{day}</span>
                      <div className="cell-events">
                        {dayEvents.map(ev => (
                          <div key={ev.id} className={`event-flag ${ev.status}`}>
                            <span className="dot"></span>
                            <span className="ev-text">{ev.title}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>

        </div>

      </div>

      <style jsx>{`
        .calendar-page-wrapper {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding-bottom: 5rem;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-title {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 800;
          color: #1e293b;
          margin: 0;
          letter-spacing: -0.04em;
        }

        .btn-primary-indigo {
          background: linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%);
          color: #fff;
          border: none;
          padding: 12px 28px;
          border-radius: 100px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 4px 15px rgba(244, 63, 94, 0.2);
        }

        .btn-primary-indigo:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(244, 63, 94, 0.3);
          opacity: 0.9;
        }

        .calendar-container {
          background: white;
          border-radius: 32px;
          border: 1px solid #f1f5f9;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .calendar-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .current-month-display {
          font-size: 1.5rem;
          font-weight: 800;
          color: #1e293b;
          margin: 0;
        }

        .nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 1px solid #f1f5f9;
          background: #fff;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.2s;
        }

        .nav-btn:hover {
          background: #f8fafc;
          color: #f43f5e;
        }

        .days-names-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          background: #f8fafc;
          border-bottom: 1px solid #f1f5f9;
        }

        .day-name {
          text-align: center;
          padding: 1rem;
          font-size: 0.75rem;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: 0.05em;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          flex: 1;
        }

        .grid-cell {
          min-height: 120px;
          border-right: 1px solid #f1f5f9;
          border-bottom: 1px solid #f1f5f9;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: background 0.2s;
        }

        .grid-cell:nth-child(7n) { border-right: none; }
        .grid-cell.empty { background: #fcfdfe; }
        .grid-cell.today { background: #fff5f7; }

        .cell-number {
          font-size: 0.9rem;
          font-weight: 700;
          color: #64748b;
        }

        .today .cell-number {
          background: #f43f5e;
          color: white;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cell-events {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .event-flag {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 2px 0;
        }

        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #3b82f6;
        }

        .ev-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: #1e293b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .event-flag.completed .dot { background: #10b981; }
        .event-flag.planning .dot { background: #f59e0b; }
        .event-flag.confirmed .dot { background: #3b82f6; }

        @media (max-width: 1024px) {
          .grid-cell { min-height: 100px; padding: 0.5rem; }
          .ev-text { display: none; }
          .dot { width: 8px; height: 8px; }
        }
      `}</style>
    </DashboardLayout>
  )
}
