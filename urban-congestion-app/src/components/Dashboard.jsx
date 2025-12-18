import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, ResponsiveContainer } from 'recharts';
import MapView from './MapView';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState('Chennai');
  const [timeRange, setTimeRange] = useState('Real-Time');
  const [showMap, setShowMap] = useState(false);

  const cityData = {
    Chennai: {
      congestion: [
        { name: 'Free Flow', value: 55, color: '#4ade80' },
        { name: 'Moderate', value: 30, color: '#fbbf24' },
        { name: 'Congested', value: 15, color: '#f87171' }
      ],
      peakHours: [
        { time: '12 AM', freeFlow: 10, moderate: 5, congested: 2 },
        { time: '2 AM', freeFlow: 8, moderate: 3, congested: 1 },
        { time: '4 AM', freeFlow: 9, moderate: 4, congested: 2 },
        { time: '6 AM', freeFlow: 25, moderate: 15, congested: 8 },
        { time: '8 AM', freeFlow: 20, moderate: 45, congested: 78 },
        { time: '10 AM', freeFlow: 35, moderate: 42, congested: 45 },
        { time: '12 PM', freeFlow: 38, moderate: 35, congested: 30 },
        { time: '2 PM', freeFlow: 40, moderate: 30, congested: 25 },
        { time: '4 PM', freeFlow: 30, moderate: 65, congested: 68 },
        { time: '6 PM', freeFlow: 18, moderate: 48, congested: 85 },
        { time: '8 PM', freeFlow: 25, moderate: 35, congested: 45 },
        { time: '10 PM', freeFlow: 28, moderate: 20, congested: 22 }
      ],
      trafficFlow: [
        { time: '6 AM', flow: 42 },
        { time: '8 AM', flow: 15 },
        { time: '10 AM', flow: 35 },
        { time: '12 PM', flow: 38 },
        { time: '2 PM', flow: 32 },
        { time: '4 PM', flow: 18 },
        { time: '6 PM', flow: 12 },
        { time: '8 PM', flow: 40 }
      ],
      incidents: [
        { title: 'Accident on Anna Salai', location: 'Near Spencer Plaza', time: '25 min ago' },
        { title: 'Road Repair', location: 'Mount Road, lane closed', time: '1.5 hours ago' },
        { title: 'Vehicle Breakdown', location: 'Marina Beach Road', time: '2 hours ago' }
      ],
      population: '10.7 million',
      state: 'Tamil Nadu',
      currentFlow: 28,
      peakFlow: 15
    },
    Bangalore: {
      congestion: [
        { name: 'Free Flow', value: 40, color: '#4ade80' },
        { name: 'Moderate', value: 35, color: '#fbbf24' },
        { name: 'Congested', value: 25, color: '#f87171' }
      ],
      peakHours: [
        { time: '12 AM', freeFlow: 12, moderate: 6, congested: 3 },
        { time: '2 AM', freeFlow: 10, moderate: 4, congested: 2 },
        { time: '4 AM', freeFlow: 11, moderate: 5, congested: 3 },
        { time: '6 AM', freeFlow: 20, moderate: 20, congested: 15 },
        { time: '8 AM', freeFlow: 15, moderate: 50, congested: 85 },
        { time: '10 AM', freeFlow: 30, moderate: 45, congested: 50 },
        { time: '12 PM', freeFlow: 35, moderate: 40, congested: 35 },
        { time: '2 PM', freeFlow: 38, moderate: 35, congested: 30 },
        { time: '4 PM', freeFlow: 25, moderate: 70, congested: 75 },
        { time: '6 PM', freeFlow: 15, moderate: 55, congested: 90 },
        { time: '8 PM', freeFlow: 22, moderate: 40, congested: 50 },
        { time: '10 PM', freeFlow: 25, moderate: 25, congested: 28 }
      ],
      trafficFlow: [
        { time: '6 AM', flow: 38 },
        { time: '8 AM', flow: 12 },
        { time: '10 AM', flow: 28 },
        { time: '12 PM', flow: 35 },
        { time: '2 PM', flow: 30 },
        { time: '4 PM', flow: 14 },
        { time: '6 PM', flow: 10 },
        { time: '8 PM', flow: 35 }
      ],
      incidents: [
        { title: 'Traffic Jam on MG Road', location: 'Near Brigade Road', time: '15 min ago' },
        { title: 'Road Construction', location: 'Outer Ring Road, 2 lanes closed', time: '2 hours ago' },
        { title: 'Bus Breakdown', location: 'Whitefield Main Road', time: '3 hours ago' }
      ],
      population: '12.3 million',
      state: 'Karnataka',
      currentFlow: 24,
      peakFlow: 12
    },
    Hyderabad: {
      congestion: [
        { name: 'Free Flow', value: 60, color: '#4ade80' },
        { name: 'Moderate', value: 25, color: '#fbbf24' },
        { name: 'Congested', value: 15, color: '#f87171' }
      ],
      peakHours: [
        { time: '12 AM', freeFlow: 15, moderate: 4, congested: 1 },
        { time: '2 AM', freeFlow: 13, moderate: 2, congested: 1 },
        { time: '4 AM', freeFlow: 14, moderate: 3, congested: 1 },
        { time: '6 AM', freeFlow: 30, moderate: 12, congested: 6 },
        { time: '8 AM', freeFlow: 25, moderate: 40, congested: 70 },
        { time: '10 AM', freeFlow: 40, moderate: 38, congested: 40 },
        { time: '12 PM', freeFlow: 42, moderate: 32, congested: 28 },
        { time: '2 PM', freeFlow: 45, moderate: 28, congested: 22 },
        { time: '4 PM', freeFlow: 35, moderate: 60, congested: 65 },
        { time: '6 PM', freeFlow: 22, moderate: 45, congested: 80 },
        { time: '8 PM', freeFlow: 30, moderate: 32, congested: 42 },
        { time: '10 PM', freeFlow: 32, moderate: 18, congested: 20 }
      ],
      trafficFlow: [
        { time: '6 AM', flow: 45 },
        { time: '8 AM', flow: 18 },
        { time: '10 AM', flow: 38 },
        { time: '12 PM', flow: 42 },
        { time: '2 PM', flow: 35 },
        { time: '4 PM', flow: 20 },
        { time: '6 PM', flow: 15 },
        { time: '8 PM', flow: 42 }
      ],
      incidents: [
        { title: 'Minor Accident on Outer Ring Road', location: 'Near HITEC City', time: '30 min ago' },
        { title: 'Signal Malfunction', location: 'Banjara Hills Junction', time: '1 hour ago' },
        { title: 'Vehicle Stalled', location: 'Gachibowli Flyover', time: '2.5 hours ago' }
      ],
      population: '9.8 million',
      state: 'Telangana',
      currentFlow: 32,
      peakFlow: 18
    },
    Mumbai: {
      congestion: [
        { name: 'Free Flow', value: 35, color: '#4ade80' },
        { name: 'Moderate', value: 40, color: '#fbbf24' },
        { name: 'Congested', value: 25, color: '#f87171' }
      ],
      peakHours: [
        { time: '12 AM', freeFlow: 8, moderate: 7, congested: 5 },
        { time: '2 AM', freeFlow: 6, moderate: 5, congested: 3 },
        { time: '4 AM', freeFlow: 7, moderate: 6, congested: 4 },
        { time: '6 AM', freeFlow: 18, moderate: 25, congested: 20 },
        { time: '8 AM', freeFlow: 12, moderate: 55, congested: 90 },
        { time: '10 AM', freeFlow: 28, moderate: 48, congested: 55 },
        { time: '12 PM', freeFlow: 32, moderate: 42, congested: 40 },
        { time: '2 PM', freeFlow: 35, moderate: 38, congested: 35 },
        { time: '4 PM', freeFlow: 20, moderate: 75, congested: 80 },
        { time: '6 PM', freeFlow: 12, moderate: 60, congested: 95 },
        { time: '8 PM', freeFlow: 18, moderate: 45, congested: 55 },
        { time: '10 PM', freeFlow: 22, moderate: 28, congested: 32 }
      ],
      trafficFlow: [
        { time: '6 AM', flow: 35 },
        { time: '8 AM', flow: 8 },
        { time: '10 AM', flow: 25 },
        { time: '12 PM', flow: 32 },
        { time: '2 PM', flow: 28 },
        { time: '4 PM', flow: 10 },
        { time: '6 PM', flow: 6 },
        { time: '8 PM', flow: 30 }
      ],
      incidents: [
        { title: 'Heavy Traffic on Western Express', location: 'Andheri to Bandra stretch', time: '10 min ago' },
        { title: 'Road Flooding', location: 'Sion-Panvel Highway', time: '45 min ago' },
        { title: 'Auto Rickshaw Accident', location: 'Dadar Junction', time: '1.5 hours ago' }
      ],
      population: '20.4 million',
      state: 'Maharashtra',
      currentFlow: 20,
      peakFlow: 8
    }
  };

  const currentData = useMemo(() => cityData[selectedCity], [selectedCity]);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/')}>
             Back to Home
          </button>
          <h1>Urban Congestion Dashboard</h1>
        </div>
        <button className="view-map-button" onClick={() => setShowMap(true)}>
           View Live Map
        </button>
      </header>

      <div className="dashboard-content">
        <aside className="sidebar">
          <div className="filter-section">
            <h3> Select City</h3>
            <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="city-select">
              <option value="Chennai">Chennai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Mumbai">Mumbai</option>
            </select>
            <div className="city-info">
              <p className="city-name"> {selectedCity}, {currentData.state}</p>
              <p className="city-population">Population: {currentData.population}</p>
            </div>
          </div>

          <div className="filter-section">
            <h3> Time Range</h3>
            <div className="time-buttons">
              {['Real-Time', 'Today', 'This Week', 'This Month'].map((range) => (
                <button
                  key={range}
                  className={`time-button ${timeRange === range ? 'active' : ''}`}
                  onClick={() => setTimeRange(range)}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3> Data Filters</h3>
            <label>Congestion Level:</label>
            <select className="filter-select">
              <option>All Levels</option>
              <option>Free Flow</option>
              <option>Moderate</option>
              <option>Congested</option>
            </select>

            <label>Road Type:</label>
            <select className="filter-select">
              <option>All Roads</option>
              <option>Highways</option>
              <option>Main Roads</option>
              <option>Local Streets</option>
            </select>
          </div>

          <div className="export-section">
            <h3> Export Data</h3>
            <button className="export-button"> Export as CSV</button>
            <button className="export-button"> Generate Report</button>
          </div>
        </aside>

        <main className="main-content-area">
          <div className="stats-grid">
            <div className="stat-card congestion-dist">
              <h3> Congestion Distribution</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={currentData.congestion}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {currentData.congestion.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="legend">
                {currentData.congestion.map((item) => (
                  <div key={item.name} className="legend-item">
                    <span className="legend-color" style={{ background: item.color }}></span>
                    <span>{item.name}: {item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="stat-card traffic-flow">
              <h3> Traffic Flow Rate</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={currentData.trafficFlow}>
                  <XAxis dataKey="time" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Line type="monotone" dataKey="flow" stroke="#4facfe" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flow-stats">
                <div>Current Flow: <strong>{currentData.currentFlow} km/h</strong></div>
                <div>Peak Today: <strong>{currentData.peakFlow} km/h</strong></div>
              </div>
              <div className="speed-bar">
                <span>Slow</span>
                <div className="bar">
                  <div className="fill" style={{ width: `{currentData.currentFlow * 1.5}%` }}></div>
                </div>
                <span>Fast</span>
              </div>
            </div>

            <div className="stat-card peak-hours">
              <h3> Peak Hours Analysis</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={currentData.peakHours}>
                  <XAxis dataKey="time" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Bar dataKey="freeFlow" fill="#4ade80" />
                  <Bar dataKey="moderate" fill="#fbbf24" />
                  <Bar dataKey="congested" fill="#f87171" />
                </BarChart>
              </ResponsiveContainer>
              <p className="peak-info">
                 Peak congestion occurs between <strong>8:00-10:00 AM</strong> & <strong>6:00-8:00 PM</strong> and <strong>5:30-7:00 PM</strong>
              </p>
            </div>

            <div className="stat-card incidents">
              <h3> Recent Incidents</h3>
              <div className="incidents-list">
                {currentData.incidents.map((incident, index) => (
                  <div key={index} className="incident-item">
                    <div className="incident-header">
                      <h4>{incident.title}</h4>
                      <span className="incident-time">{incident.time}</span>
                    </div>
                    <p>{incident.location}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {showMap && <MapView selectedCity={selectedCity} onClose={() => setShowMap(false)} />}
    </div>
  );
};

export default Dashboard;
