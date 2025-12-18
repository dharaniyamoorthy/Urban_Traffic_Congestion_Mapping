$dashboardCSS = @"
.dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #0a1828 0%, #1a2a3a 50%, #2a3f54 100%);
  color: white;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(79, 172, 254, 0.2);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.back-button {
  padding: 0.7rem 1.5rem;
  background: rgba(79, 172, 254, 0.2);
  border: 1px solid #4facfe;
  border-radius: 8px;
  color: #4facfe;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: rgba(79, 172, 254, 0.3);
  transform: translateX(-3px);
}

.dashboard-header h1 {
  font-size: 1.8rem;
  font-weight: 600;
}

.view-map-button {
  padding: 0.8rem 2rem;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.view-map-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(79, 172, 254, 0.4);
}

.dashboard-content {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
  padding: 2rem;
  max-width: 1800px;
  margin: 0 auto;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.filter-section {
  background: rgba(15, 32, 56, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
}

.filter-section h3 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #4facfe;
}

.city-select, .filter-select {
  width: 100%;
  padding: 0.7rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(79, 172, 254, 0.3);
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.city-select:focus, .filter-select:focus {
  outline: none;
  border-color: #4facfe;
}

.city-info {
  margin-top: 0.5rem;
}

.city-name {
  font-weight: 600;
  color: #4facfe;
  margin-bottom: 0.3rem;
}

.city-population {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
}

.time-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.time-button {
  padding: 0.6rem;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(79, 172, 254, 0.3);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.time-button.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: #667eea;
}

.time-button:hover {
  border-color: #4facfe;
}

.filter-section label {
  display: block;
  margin: 0.8rem 0 0.3rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
}

.export-section {
  background: rgba(15, 32, 56, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
}

.export-section h3 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #4facfe;
}

.export-button {
  width: 100%;
  padding: 0.8rem;
  background: rgba(79, 172, 254, 0.2);
  border: 1px solid #4facfe;
  border-radius: 8px;
  color: #4facfe;
  cursor: pointer;
  font-size: 0.95rem;
  margin-bottom: 0.7rem;
  transition: all 0.3s ease;
}

.export-button:hover {
  background: rgba(79, 172, 254, 0.3);
}

.main-content-area {
  overflow-y: auto;
  max-height: calc(100vh - 150px);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.stat-card {
  background: rgba(15, 32, 56, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(79, 172, 254, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.stat-card h3 {
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  color: #4facfe;
}

.chart-container {
  display: flex;
  justify-content: center;
  margin: 1rem 0;
}

.legend {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 1rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.legend-color {
  width: 20px;
  height: 20px;
  border-radius: 4px;
}

.flow-stats {
  display: flex;
  justify-content: space-between;
  margin: 1rem 0;
  padding: 0.8rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
}

.flow-stats strong {
  color: #4facfe;
}

.speed-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

.bar {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  overflow: hidden;
}

.bar .fill {
  height: 100%;
  background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%);
  border-radius: 10px;
  transition: width 0.3s ease;
}

.peak-info {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(251, 191, 36, 0.1);
  border-left: 3px solid #fbbf24;
  border-radius: 8px;
  font-size: 0.95rem;
}

.peak-info strong {
  color: #fbbf24;
}

.incidents-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.incident-item {
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-left: 3px solid #f87171;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.incident-item:hover {
  background: rgba(0, 0, 0, 0.5);
  transform: translateX(5px);
}

.incident-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.incident-header h4 {
  font-size: 1rem;
  color: #f87171;
}

.incident-time {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
}

.incident-item p {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
}

.congestion-dist {
  grid-column: span 1;
}

.traffic-flow {
  grid-column: span 1;
}

.peak-hours {
  grid-column: span 2;
}

.incidents {
  grid-column: span 2;
}

@media (max-width: 1400px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .peak-hours, .incidents {
    grid-column: span 1;
  }
}
"@

$dashboardCSS | Out-File -FilePath "src\components\Dashboard.css" -Encoding utf8

Write-Host "Dashboard.css created successfully!"
