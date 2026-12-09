
import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  return (
    <div className="app">
      <header className="topbar">
        <h2>🚗 ELHAANY</h2>
        <span>الحقني</span>
      </header>

      <main className="home">
        {activeTab === 'Home' && (
          <>
            <div className="welcome">
              <p>Good evening, Driver 👋</p>
              <h1>Where do you need help?</h1>
              <p>Your roadside assistance is just one tap away.</p>
            </div>

            <button className="sos" onClick={() => setActiveTab('SOS')}>
  <span>🆘</span>
  <strong>EMERGENCY SOS</strong>
  <small>Get immediate roadside assistance</small>
</button>

            <h2>Roadside Assistance</h2>
            <div className="services">
              <div className="service">🚛<p>Tow Truck</p></div>
              <div className="service">🛞<p>Flat Tire</p></div>
              <div className="service">🔋<p>Battery</p></div>
              <div className="service">⛽<p>Fuel Delivery</p></div>
            </div>

            <h2>More Services</h2>
            <div className="more">
              <div>🚿 <strong>Mobile Car Wash</strong></div>
              <div>🔧 <strong>Car Maintenance</strong></div>
              <div>📍 <strong>Nearby Workshops</strong></div>
            </div>

            <h2>My Vehicle</h2>
            <div className="vehicle">
              <span>🚘</span>
              <div>
                <strong>2025 SEAT Ibiza</strong>
                <p>License plate: 4589</p>
              </div>
              <span>›</span>
            </div>
          </>
        )}

{activeTab === 'SOS' && (
  <>
    <button
      className="back-button"
      onClick={() => setActiveTab('Home')}
    >
      ← Back to Home
    </button>

    <h1>Emergency SOS</h1>
    <p>Request immediate roadside assistance.</p>

    <div className="location-card">
      <span>📍</span>
      <div>
        <strong>Your Current Location</strong>
        <p>90th Street, New Cairo</p>
        <small>GPS location enabled</small>
      </div>
      <span className="gps-status">●</span>
    </div>

    <h2>Your Vehicle</h2>
    <div className="vehicle">
      <span>🚘</span>
      <div>
        <strong>2025 SEAT Ibiza</strong>
        <p>License plate: 4589</p>
      </div>
    </div>

    <div className="emergency-warning">
      <strong>Need immediate help?</strong>
      <p>
        We'll use your location and vehicle details
        to prepare your emergency towing request.
      </p>
    </div>

    <button
      className="sos confirm-sos"
      onClick={() => alert('Demo: Emergency request submitted!')}
    >
      <strong>REQUEST EMERGENCY TOWING</strong>
      <small>Get help as soon as possible</small>
    </button>
  </>
)}

        {activeTab === 'Nearby' && (
          <>
            <h1>Nearby Services</h1>
            <p>Find workshops and services around you.</p>
            <input placeholder="Search for a workshop..." />
            <div className="more">
              <div>
                <strong>AutoFix Pro Center</strong>
                <p>⭐ 4.8 · 1.2 km · Open until 10 PM</p>
              </div>
              <div>
                <strong>El-Amal Car Service</strong>
                <p>⭐ 4.5 · 2.7 km · Open 24 hours</p>
              </div>
              <div>
                <strong>Nasr Tire House</strong>
                <p>⭐ 4.2 · 3.4 km · Closed</p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'Garage' && (
          <>
            <h1>My Garage</h1>
            <p>Your saved vehicles</p>
            <div className="vehicle">
              <span>🚘</span>
              <div>
                <strong>2025 SEAT Ibiza</strong>
                <p>License plate: 4589</p>
                <small>Default vehicle</small>
              </div>
            </div>
            <button className="sos">+ Add a Car</button>
            <h2>Service History</h2>
            <div className="more">
              <div>🚿 Mobile Car Wash <p>144 EGP · Nov 10, 2026</p></div>
              <div>🔋 Battery Jump-start <p>120 EGP · Oct 04, 2026</p></div>
            </div>
          </>
        )}

        {activeTab === 'Profile' && (
          <>
            <h1>My Profile</h1>
            <p>Welcome, Sample Driver</p>
            <div className="more">
              <div>🚘 <strong>My Garage</strong></div>
              <div>📅 <strong>Upcoming Bookings</strong></div>
              <div>🔔 <strong>Notifications</strong></div>
              <div>📍 <strong>Saved Locations</strong></div>
            </div>
          </>
        )}
      </main>

      <nav className="bottom-nav">
        {['Home', 'Nearby', 'Garage', 'Profile'].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? 'nav-item active' : 'nav-item'}
            onClick={() => setActiveTab(tab)}
          >
            <span>
              {tab === 'Home' ? '🏠' :
               tab === 'Nearby' ? '📍' :
               tab === 'Garage' ? '🚘' : '👤'}
            </span>
            <small>{tab}</small>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
