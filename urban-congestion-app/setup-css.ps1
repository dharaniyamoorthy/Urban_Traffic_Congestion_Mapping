$landingCSS = @"
.landing-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0a1828 0%, #1a2a3a 50%, #2a3f54 100%);
  color: white;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 4rem;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo-icon {
  font-size: 2rem;
}

.logo h1 {
  font-size: 1.8rem;
  font-weight: 600;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: 2.5rem;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-size: 1.1rem;
  transition: color 0.3s ease;
}

.nav-links a:hover {
  color: #4facfe;
}

.main-content {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 100px);
  padding: 2rem 4rem;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  max-width: 1400px;
  width: 100%;
  align-items: center;
}

.text-section {
  animation: fadeInLeft 1s ease-out;
}

.main-title {
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 1.6rem;
  color: #4facfe;
  margin-bottom: 1.5rem;
  line-height: 1.4;
  font-weight: 500;
}

.description {
  font-size: 1.15rem;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 2.5rem;
}

.button-group {
  display: flex;
  gap: 1.5rem;
}

.launch-button {
  padding: 1.2rem 2.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  border: none;
  border-radius: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
}

.launch-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
}

.secondary-button {
  padding: 1.2rem 2.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  border: 2px solid #4facfe;
  border-radius: 50px;
  background: transparent;
  color: #4facfe;
  cursor: pointer;
  transition: all 0.3s ease;
}

.secondary-button:hover {
  background: rgba(79, 172, 254, 0.1);
  transform: translateY(-3px);
}

.visual-section {
  display: flex;
  justify-content: center;
  align-items: center;
  animation: fadeInRight 1s ease-out;
}

.traffic-lights {
  background: rgba(15, 32, 56, 0.6);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(79, 172, 254, 0.3);
  border-radius: 30px;
  padding: 4rem 6rem;
  display: flex;
  gap: 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}

.traffic-light {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.3);
  animation: pulse 2s ease-in-out infinite;
}

.traffic-light.green {
  background: radial-gradient(circle, #4ade80 0%, #22c55e 100%);
  box-shadow: 0 0 40px rgba(74, 222, 128, 0.6);
}

.traffic-light.yellow {
  background: radial-gradient(circle, #fbbf24 0%, #f59e0b 100%);
  box-shadow: 0 0 40px rgba(251, 191, 36, 0.6);
  animation-delay: 0.3s;
}

.traffic-light.red {
  background: radial-gradient(circle, #f87171 0%, #ef4444 100%);
  box-shadow: 0 0 40px rgba(248, 113, 113, 0.6);
  animation-delay: 0.6s;
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
"@

$landingCSS | Out-File -FilePath "src\components\LandingPage.css" -Encoding utf8

Write-Host "LandingPage.css created successfully!"
