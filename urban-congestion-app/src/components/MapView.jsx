import { useState, useEffect } from 'react';
import './MapView.css';

const MapView = ({ selectedCity: initialCity, onClose }) => {
  const [selectedCity, setSelectedCity] = useState(initialCity || 'Chennai');
  const [map, setMap] = useState(null);

  const cityCoordinates = {
    Chennai: { lat: 13.0827, lng: 80.2707, zoom: 12 },
    Bangalore: { lat: 12.9716, lng: 77.5946, zoom: 12 },
    Hyderabad: { lat: 17.3850, lng: 78.4867, zoom: 12 },
    Mumbai: { lat: 19.0760, lng: 72.8777, zoom: 12 }
  };

  const cityTrafficData = {
    Chennai: [
      { id: 1, lat: 13.0827, lng: 80.2707, type: 'congestion', severity: 'high', location: 'Anna Salai' },
      { id: 2, lat: 13.0878, lng: 80.2785, type: 'congestion', severity: 'high', location: 'Mount Road' },
      { id: 3, lat: 13.0475, lng: 80.2809, type: 'incident', location: 'Marina Beach Road', info: 'Vehicle Breakdown' },
      { id: 4, lat: 13.0569, lng: 80.2425, type: 'congestion', severity: 'medium', location: 'T Nagar' },
      { id: 5, lat: 13.1067, lng: 80.2897, type: 'congestion', severity: 'high', location: 'Spencer Plaza Area' }
    ],
    Bangalore: [
      { id: 1, lat: 12.9716, lng: 77.5946, type: 'congestion', severity: 'high', location: 'MG Road' },
      { id: 2, lat: 12.9698, lng: 77.6452, type: 'congestion', severity: 'high', location: 'Whitefield' },
      { id: 3, lat: 12.9352, lng: 77.6245, type: 'incident', location: 'Koramangala', info: 'Accident' }
    ],
    Hyderabad: [
      { id: 1, lat: 17.3850, lng: 78.4867, type: 'congestion', severity: 'high', location: 'HITEC City' },
      { id: 2, lat: 17.4239, lng: 78.4738, type: 'congestion', severity: 'medium', location: 'Banjara Hills' },
      { id: 3, lat: 17.4400, lng: 78.3489, type: 'incident', location: 'Gachibowli', info: 'Vehicle Stalled' }
    ],
    Mumbai: [
      { id: 1, lat: 19.0760, lng: 72.8777, type: 'congestion', severity: 'high', location: 'Andheri' },
      { id: 2, lat: 19.0596, lng: 72.8295, type: 'congestion', severity: 'high', location: 'Bandra' },
      { id: 3, lat: 19.1136, lng: 72.8697, type: 'incident', location: 'Dadar', info: 'Auto Accident' }
    ]
  };

  useEffect(() => {
    const initMap = async () => {
      const L = await import('leaflet');
      
      const coords = cityCoordinates[selectedCity];
      
      if (map) {
        map.remove();
      }

      const newMap = L.map('map-container').setView([coords.lat, coords.lng], coords.zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(newMap);

      const markers = cityTrafficData[selectedCity] || [];
      
      markers.forEach(marker => {
        if (marker.type === 'congestion') {
          L.circle([marker.lat, marker.lng], {
            color: marker.severity === 'high' ? '#dc2626' : '#f59e0b',
            fillColor: marker.severity === 'high' ? '#f87171' : '#fbbf24',
            fillOpacity: 0.6,
            radius: marker.severity === 'high' ? 300 : 200,
            weight: 3
          }).addTo(newMap)
            .bindPopup(`<strong>${marker.location}</strong><br/>Status: ${marker.severity === 'high' ? 'High Congestion' : 'Moderate Traffic'}`);
        } else {
          L.marker([marker.lat, marker.lng]).addTo(newMap)
            .bindPopup(`<strong>${marker.location}</strong><br/>${marker.info}`);
        }
      });

      setMap(newMap);
    };

    initMap();

    return () => {
      if (map) {
        map.remove();
      }
    };
  }, [selectedCity]);

  return (
    <div className="map-view-overlay">
      <div className="map-view-container">
        <div className="map-header">
          <div className="map-header-left">
            <h2> Live Traffic Map</h2>
            <select 
              value={selectedCity} 
              onChange={(e) => setSelectedCity(e.target.value)} 
              className="map-city-select"
            >
              <option value="Chennai">Chennai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Mumbai">Mumbai</option>
            </select>
          </div>
          <button className="close-map-btn" onClick={onClose}> Close</button>
        </div>
        
        <div className="map-canvas">
          <div id="map-container" style={{ width: '100%', height: '100%' }}></div>
        </div>

        <div className="map-footer">
          <div className="map-legend">
            <div className="legend-item">
              <div className="legend-marker congestion high"></div>
              <span>High Congestion</span>
            </div>
            <div className="legend-item">
              <div className="legend-marker congestion medium"></div>
              <span>Moderate Traffic</span>
            </div>
            <div className="legend-item">
              <div className="legend-marker incident"></div>
              <span>Incidents</span>
            </div>
          </div>
          <div className="traffic-speed">
            <span className="speed-icon"></span>
            <span className="speed-value">{selectedCity} - Real-time Traffic</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
