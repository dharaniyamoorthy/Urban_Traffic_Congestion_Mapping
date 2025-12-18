import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleLaunchDashboard = () => {
    navigate('/dashboard');
  };

  const handleSparkWebUI = () => {
    window.open('https://unceded-bivoltine-blanca.ngrok-free.dev/', '_blank');
  };

  return (
    <div className="landing-page">
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon"></div>
          <h1>Urban Analytics</h1>
        </div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#technology">Technology</a>
        </div>
      </nav>

      <main className="main-content">
        <div className="content-wrapper">
          <div className="text-section">
            <h1 className="main-title">
              Urban Congestion<br />
              Mapping Platform
            </h1>
            <p className="subtitle">
              Unlock Deep Insights into Traffic Patterns<br />
              with Real-Time Congestion Analysis
            </p>
            <p className="description">
              Leverage advanced data analytics and mapping technology to
              analyze traffic congestion, understand flow patterns, and
              discover actionable insights from urban mobility data in real-time.
            </p>

            <div className="button-group">
              <button className="launch-button" onClick={handleLaunchDashboard}>
                 Launch Dashboard
              </button>
              <button className="secondary-button" onClick={handleSparkWebUI}>
                 Spark Web UI
              </button>
            </div>
          </div>

          <div className="visual-section">
            <div className="traffic-lights">
              <div className="traffic-light green"></div>
              <div className="traffic-light yellow"></div>
              <div className="traffic-light red"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
