import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

// Custom Map Controller to handle panning/zooming
function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || 13, {
        animate: true,
        duration: 1.5
      });
    }
  }, [center, zoom, map]);
  return null;
}

export default function SatelliteMapEngine({ eventSpots, activeEvent, onEventSelect }) {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [L, setL] = useState(null);

  useEffect(() => {
    // Only import leaflet on the client side
    import('leaflet').then((Leaflet) => {
      setL(Leaflet);
      setIsClient(true);
    });
  }, []);

  if (!isClient || !L) return <div className="map-loading-placeholder">Preparing Grid...</div>;

  // Custom droplet icon
  const createDropletIcon = (status) => {
    const color = status === 'today' ? '#f43f5e' : status === 'upcoming' ? '#3b82f6' : '#10b981';
    
    return L.divIcon({
      className: 'droplet-marker',
      html: `
        <div class="marker-pin" style="background: ${color}">
          <div class="inner-circ"></div>
        </div>
      `,
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -40]
    });
  };

  const center = activeEvent && activeEvent.latLng 
    ? activeEvent.latLng 
    : (eventSpots.length > 0 ? eventSpots[0].latLng : [49.2827, -123.1207]); // Default to Vancouver

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      <MapContainer 
        center={center} 
        zoom={13} 
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', borderRadius: '1.5rem' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapController center={center} zoom={activeEvent ? 15 : 13} />

        {eventSpots.map(spot => (
          <Marker 
            key={spot.id} 
            position={spot.latLng}
            icon={createDropletIcon(spot.status)}
            eventHandlers={{
              click: () => onEventSelect(spot)
            }}
          >
            <Popup className="premium-popup">
              <div className="popup-content">
                <h4 className="popup-title">{spot.name}</h4>
                <p className="popup-loc">{spot.location}</p>
                <div className="popup-footer">
                  <span className={`status-tag ${spot.status}`}>{spot.status}</span>
                  <button 
                    className="goto-btn"
                    onClick={() => router.push(`/dashboard/events/${spot.id}`)}
                  >
                    Details
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <style jsx global>{`
        .droplet-marker {
          background: transparent;
          border: none;
        }

        .marker-pin {
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          position: absolute;
          transform: rotate(-45deg);
          left: 50%;
          top: 50%;
          margin: -15px 0 0 -15px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .inner-circ {
          width: 12px;
          height: 12px;
          background: white;
          border-radius: 50%;
          transform: rotate(45deg);
        }

        .premium-popup .leaflet-popup-content-wrapper {
          background: white !important;
          border-radius: 12px !important;
          padding: 0 !important;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important;
        }

        .popup-content { padding: 12px; min-width: 180px; }
        .popup-title { font-weight: 800; font-size: 1rem; margin: 0 0 4px; color: #1e293b; }
        .popup-loc { font-size: 0.8rem; color: #64748b; margin-bottom: 8px; }
        
        .popup-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 8px; }
        .status-tag { font-size: 0.6rem; font-weight: 800; text-transform: uppercase; padding: 2px 8px; border-radius: 4px; }
        .status-tag.today { background: #fee2e2; color: #ef4444; }
        .status-tag.upcoming { background: #dbeafe; color: #2563eb; }
        .status-tag.completed { background: #dcfce7; color: #16a34a; }

        .goto-btn { background: #2563eb; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 0.7rem; cursor: pointer; }
      `}</style>
    </div>
  );
}
