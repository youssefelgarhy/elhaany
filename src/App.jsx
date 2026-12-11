
import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Home')
const [towDestination, setTowDestination] = useState('SEAT Service Center')
const [towSubmitted, setTowSubmitted] = useState(false)
const [washPackage, setWashPackage] = useState('Exterior Foam Wash')
const [washPromo, setWashPromo] = useState(false)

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
              <button
   className="service"
   onClick={() => setActiveTab('Tow')}
 >
   🚛
   <p>Tow Truck</p>
 </button>
               <button
   className="service"
   onClick={() => setActiveTab('Tire')}
 >
   🛞
   <p>Flat Tire</p>
 </button>
              <button
  className="service"
  onClick={() => setActiveTab('Battery')}
>
  🔋
  <p>Battery</p>
</button>
             <button
  className="service"
  onClick={() => setActiveTab('Fuel')}
>
  ⛽
  <p>Fuel Delivery</p>
</button>
            </div>

            <h2>More Services</h2>
            <div className="more">
              <button
  className="service"
  onClick={() => setActiveTab('Wash')}
>
  🚿
  <p>Mobile Car Wash</p>
</button>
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
{activeTab === 'Tow' && towSubmitted && (
  <>
    <h1>🎉 Request Confirmed!</h1>
    <p>Your tow truck has been assigned.</p>

    <div className="emergency-warning">
      <h2>🚛 Your Rescue Driver</h2>
      <h2>Ahmed Mahmoud</h2>
      <p>⭐ 4.9 Rating</p>
      <p>Truck plate: 1234</p>
      <h1>7 min</h1>
      <p>Estimated arrival time</p>
    </div>

    <h2>Request Details</h2>
    <div className="more">
      <div>
        <strong>Pickup</strong>
        <p>90th Street, New Cairo</p>
      </div>
      <div>
        <strong>Destination</strong>
        <p>{towDestination}</p>
      </div>
      <div>
        <strong>Status</strong>
        <p>Driver is on the way 🚛</p>
      </div>
    </div>

    <button
      className="sos"
      onClick={() => {
        setTowSubmitted(false)
        setActiveTab('Home')
      }}
    >
      BACK TO HOME
    </button>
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
{activeTab === 'Tow' && !towSubmitted && (
  <>
    <button
      className="back-button"
      onClick={() => setActiveTab('Home')}
    >
      ← Back to Home
    </button>

    <h1>🚛 Tow Truck Request</h1>
    <p>Choose where you want your vehicle delivered.</p>

    <h2>Pickup Location</h2>
    <div className="location-card">
      <span>📍</span>
      <div>
        <strong>Your Current Location</strong>
        <p>90th Street, New Cairo</p>
        <small>GPS location enabled (demo)</small>
      </div>
    </div>

    <h2>Drop-off Destination</h2>
    <div className="more">
      <select
        value={towDestination}
        onChange={(e) => setTowDestination(e.target.value)}
      >
        <option value="SEAT Service Center">
          SEAT Service Center — Nasr City
        </option>
        <option value="Home Garage">
          Home Garage — Maadi
        </option>
      </select>
    </div>

    <h2>Available Tow Trucks</h2>
    <div className="vehicle">
      <span>🚛</span>
      <div>
        <strong>3 tow trucks available</strong>
        <p>Estimated arrival: 7 minutes</p>
      </div>
    </div>

    <h2>Estimated Fare</h2>
    <div className="emergency-warning">
      <p>Base fee: 98 EGP</p>
      <p>
        Distance: {towDestination === 'SEAT Service Center' ? '8.4 km' : '11 km'}
      </p>
      <h2>
        {towDestination === 'SEAT Service Center' ? '350' : '428'} EGP
      </h2>
      <small>Includes 30 EGP per kilometer.</small>
    </div>

    <button
      className="sos confirm-sos"
      onClick={() => setTowSubmitted(true)}
    >
      CONFIRM TOW REQUEST
    </button>
  </>
)}
{activeTab === 'Tire' && (
  <>
    <button className="back-button" onClick={() => setActiveTab('Home')}>
      ← Back to Home
    </button>

    <h1>🛞 Flat Tire Assistance</h1>
    <p>Get professional help with your flat tire.</p>

    <div className="location-card">
      <span>📍</span>
      <div>
        <strong>Your Location</strong>
        <p>90th Street, New Cairo</p>
      </div>
    </div>

    <div className="emergency-warning">
      <h2>Service Price</h2>
      <p>Flat tire repair: 150 EGP</p>
      <p>Callout fee: 60 EGP</p>
      <h1>210 EGP</h1>
      <p>Estimated arrival: 15–20 minutes</p>
    </div>

    <button
      className="sos confirm-sos"
      onClick={() => alert('Demo: Flat tire assistance requested!')}
    >
      REQUEST ASSISTANCE
    </button>
  </>
)}
{activeTab === 'Battery' && (
  <>
    <button className="back-button" onClick={() => setActiveTab('Home')}>
      ← Back to Home
    </button>

    <h1>🔋 Battery Jump-start</h1>
    <p>Get help with your dead car battery.</p>

    <div className="location-card">
      <span>📍</span>
      <div>
        <strong>Your Location</strong>
        <p>90th Street, New Cairo</p>
      </div>
    </div>

    <div className="emergency-warning">
      <h2>Service Price</h2>
      <p>Battery jump-start: 120 EGP</p>
      <p>Callout fee: 60 EGP</p>
      <h1>180 EGP</h1>
      <p>Estimated arrival: 12–18 minutes</p>
    </div>

    <button
      className="sos confirm-sos"
      onClick={() => alert('Demo: Battery assistance requested!')}
    >
      REQUEST BATTERY ASSISTANCE
    </button>
  </>
)}
{activeTab === 'Fuel' && (
  <>
    <button className="back-button" onClick={() => setActiveTab('Home')}>
      ← Back to Home
    </button>

    <h1>⛽ Fuel Delivery</h1>
    <p>Choose your fuel type and quantity.</p>

    <div className="location-card">
      📍 90th Street, New Cairo
    </div>

    <h2>Fuel Type</h2>
    <select id="fuelType">
      <option value="20.75">80 — 20.75 EGP/L</option>
      <option value="22.25">92 — 22.25 EGP/L</option>
      <option value="24">95 — 24 EGP/L</option>
    </select>

    <h2>Liters (5–30)</h2>
    <input id="fuelLiters" type="number" min="5" max="30" defaultValue="10" />

    <div className="emergency-warning">
      <p>Delivery fee: 60 EGP</p>
      <p>Final price = fuel price × liters + 60 EGP</p>
    </div>

    <button
      className="sos confirm-sos"
      onClick={() => {
        const price = Number(document.getElementById('fuelType').value)
        const liters = Number(document.getElementById('fuelLiters').value)

        if (!Number.isInteger(liters) || liters < 5 || liters > 30) {
          alert('Please enter between 5 and 30 liters.')
          return
        }

        alert(`Fuel request submitted! Total: ${(price * liters + 60).toFixed(2)} EGP`)
      }}
    >
      CALCULATE & REQUEST FUEL
    </button>
  </>
)}
{activeTab === 'Wash' && (
  <>
    <button className="back-button" onClick={() => setActiveTab('Home')}>
      ← Back to Home
    </button>

    <h1>🚿 Mobile Car Wash</h1>
    <p>We wash your car wherever it's parked.</p>

    <h2>Choose a Package</h2>

    <div className="more">
  {[
    { name: 'Exterior Foam Wash', price: 180 },
    { name: 'Full Interior & Exterior', price: 300 },
    { name: 'Basic Maintenance Checkup', price: 250 }
  ].map((item) => (
    <button
      key={item.name}
      className="service"
      onClick={() => {
        setWashPackage(item.name)
        setWashPromo(false)
      }}
      style={{
        border: washPackage === item.name ? '2px solid #40C8B5' : 'none'
      }}
    >
      <strong>{item.name}</strong>
      <p>{item.price} EGP</p>
    </button>
  ))}
</div>

    <h2>Parking Location</h2>
    <div className="location-card">
      📍 Tagamo3, Gate 2
    </div>

    <h2>Promo Code</h2>
<input
  placeholder="Enter promo code"
  id="washPromoInput"
/>

<button
  className="sos confirm-sos"
  onClick={() => {
    const promo = document.getElementById('washPromoInput').value.trim()

    if (promo === 'ELHAANY20') {
      setWashPromo(true)
      alert('20% discount applied!')
    } else {
      setWashPromo(false)
      alert('Invalid promo code.')
    }
  }}
>
  APPLY PROMO
</button>

<h2>Final Price</h2>
<h1>
  {(
    ({ 'Exterior Foam Wash': 180, 'Full Interior & Exterior': 300, 'Basic Maintenance Checkup': 250 }[washPackage]) *
    (washPromo ? 0.8 : 1)
  ).toFixed(2)} EGP
</h1>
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
