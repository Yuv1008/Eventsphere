// Yuvraj Singh Goraya #300206199
import DashboardLayout from '../../components/DashboardLayout'
import { useState, useMemo, useEffect } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { MapPin, Tag, Star, Clock } from 'lucide-react'

const SatelliteMapEngine = dynamic(
  () => import('../../components/SatelliteMapEngine'),
  { ssr: false, loading: () => <div className="map-loading-placeholder">Loading Map Nodes...</div> }
)

export default function MapPage() {
  const [activeEvent, setActiveEvent] = useState(null)
  const [eventSpots, setEventSpots] = useState([])
  const router = useRouter()

  const cityCoords = {
    'Vancouver': [49.2827, -123.1207],
    'Toronto': [43.6532, -79.3832],
    'New York': [40.7128, -74.0060],
    'London': [51.5074, -0.1278],
    'Paris': [48.8566, 2.3522],
    'Abbotsford': [49.0504, -122.3045],
    'Chilliwack': [49.1579, -121.9515],
    'Mission': [49.1337, -122.3112]
  }

  const getLatLng = (location) => {
    const defaultInland = [49.1042, -122.6604];
    
    if (!location) return defaultInland;
    
    const locLower = location.toLowerCase();
    for (const city in cityCoords) {
      if (locLower.includes(city.toLowerCase())) {
        return [
          cityCoords[city][0] + (Math.random() * 0.01 - 0.005), 
          cityCoords[city][1] + (Math.random() * 0.01 - 0.005)
        ]
      }
    }
    
    // Fallback for unknown locations: center them inland with minimal jitter
    return [
      defaultInland[0] + (Math.random() * 0.02 - 0.01), 
      defaultInland[1] + (Math.random() * 0.02 - 0.01)
    ]
  }

  useEffect(() => {
    fetchMapEvents()
  }, [])

  const fetchMapEvents = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await axios.get('http://localhost:8000/events/', {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      const mapped = response.data.map((e) => {
        const coords = getLatLng(e.location)
        return {
          id: e.id,
          name: e.title,
          location: e.location || 'Undisclosed Location',
          tag: e.category || 'Event',
          latLng: coords,
          status: e.status ? e.status.toLowerCase() : 'upcoming',
          date: e.date,
          img: `https://images.unsplash.com/photo-${1511795409834 + (e.id % 500)}?w=400`
        }
      })
      setEventSpots(mapped)
    } catch (err) {
      console.error('Map data fetch failed', err)
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('token')
        router.push('/auth')
      }
    }
  }

  return (
    <DashboardLayout title="Event Map">
      <div className="map-page-wrapper">
        
        {/* Header Section */}
        <header className="page-header">
          <h1 className="header-title">Event Map</h1>
          <p className="header-subtitle">See where your events are happening.</p>
        </header>

        {/* Map Container */}
        <div className="map-view-hero">
          <div className="map-frame">
            <SatelliteMapEngine 
              eventSpots={eventSpots}
              activeEvent={activeEvent}
              onEventSelect={setActiveEvent}
            />
          </div>
        </div>

        {/* Events Grid Below Map */}
        <div className="events-grid-below">
          <AnimatePresence>
            {eventSpots.map((spot, idx) => (
              <motion.div
                key={spot.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`event-mini-card ${activeEvent?.id === spot.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveEvent(spot);
                  // Scroll map into view if needed
                }}
              >
                <div className="card-inner">
                  <div className="card-icon">
                    <MapPin size={20} color="#f43f5e" />
                  </div>
                  <div className="card-content">
                    <h4 className="card-title">{spot.name}</h4>
                    <p className="card-location">{spot.location}</p>
                  </div>
                  <div className={`status-badge-mini ${spot.status}`}>
                    {spot.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {eventSpots.length === 0 && (
            <div className="empty-state">
              <p>No events found. Start by creating one!</p>
              <button className="btn-create-small" onClick={() => router.push('/dashboard/events/create')}>+ New Event</button>
            </div>
          )}
        </div>

      </div>

      <style jsx>{`
        .map-page-wrapper {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          padding-bottom: 5rem;
        }

        .page-header {
          margin-bottom: 0.5rem;
        }

        .header-title {
          font-family: var(--font-heading);
          font-size: 3rem;
          font-weight: 800;
          color: #1e293b;
          margin: 0 0 8px;
          letter-spacing: -0.04em;
        }

        .header-subtitle {
          font-size: 1.1rem;
          color: #64748b;
          font-weight: 500;
          margin: 0;
        }

        /* Map Styling */
        .map-view-hero {
          width: 100%;
          height: 550px;
          position: relative;
        }

        .map-frame {
          width: 100%;
          height: 100%;
          border-radius: 32px;
          overflow: hidden;
          background: #fff;
          border: 1px solid #f1f5f9;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.05);
        }

        /* Grid Styling */
        .events-grid-below {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
          gap: 1.5rem;
        }

        .event-mini-card {
          background: #fff;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          padding: 1.5rem;
          cursor: pointer;
          transition: all 0.3s var(--transition-smooth);
        }

        .event-mini-card:hover {
          transform: translateY(-4px);
          border-color: #f43f5e;
          box-shadow: 0 15px 30px rgba(244, 63, 94, 0.05);
        }

        .event-mini-card.active {
          border-color: #f43f5e;
          background: #fff5f7;
        }

        .card-inner {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .card-icon {
          width: 48px;
          height: 48px;
          background: #fff5f7;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .card-content {
          flex: 1;
        }

        .card-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #1e293b;
          margin: 0 0 4px;
          letter-spacing: -0.02em;
        }

        .card-location {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 600;
          margin: 0;
        }

        .status-badge-mini {
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .status-badge-mini.confirmed, .status-badge-mini.today { background: #dcfce7; color: #16a34a; }
        .status-badge-mini.planning, .status-badge-mini.upcoming { background: #fef9c3; color: #a16207; }
        .status-badge-mini.completed { background: #f1f5f9; color: #64748b; }

        .empty-state {
          grid-column: 1 / -1;
          text-align: center;
          padding: 4rem;
          color: #94a3b8;
          font-weight: 600;
        }

        .btn-create-small {
          margin-top: 1rem;
          background: #f43f5e;
          color: #fff;
          border: none;
          padding: 10px 24px;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .events-grid-below { grid-template-columns: 1fr; }
          .header-title { font-size: 2.5rem; }
        }
      `}</style>
    </DashboardLayout>
  )
}
