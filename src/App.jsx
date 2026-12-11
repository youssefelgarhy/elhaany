
import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  const [towDestination, setTowDestination] = useState('SEAT Service Center')
  const [towSubmitted, setTowSubmitted] = useState(false)

  const [washPackage, setWashPackage] = useState('Exterior Foam Wash')
  const [washPromo, setWashPromo] = useState(false)
  const [washBookingSubmitted, setWashBookingSubmitted] = useState(false)
  const [washConfirmedDate, setWashConfirmedDate] = useState('')
  const [washConfirmedTime, setWashConfirmedTime] = useState('')
 const [nearbySearch, setNearbySearch] = useState('')
 const [nearbyCategory, setNearbyCategory] = useState('All')
  const washPrices = {
    'Exterior Foam Wash': 180,
    'Full Interior & Exterior': 300,
    'Basic Maintenance Checkup': 250
  }

  const washFinalPrice = washPrices[washPackage] * (washPromo ? 0.8 : 1)

  return (
    <div className="app">
      <header className="topbar">
        <h2>🚗 ELHAANY</h2>
        <span>الحقني</span>
      </header>

      <main className="home">

        {/* HOME */}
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
              <button className="service" onClick={() => setActiveTab('Tow')}>
                🚛
                <p>Tow Truck</p>
              </button>

              <button className="service" onClick={() => setActiveTab('Tire')}>
                🛞
                <p>Flat Tire</p>
              </button>

              <button className="service" onClick={() => setActiveTab('Battery')}>
                🔋
                <p>Battery</p>
              </button>

              <button className="service" onClick={() => setActiveTab('Fuel')}>
                ⛽
                <p>Fuel Delivery</p>
              </button>
            </div>

            <h2>More Services</h2>

            <div className="more">
              <button className="service" onClick={() => {
                setWashBookingSubmitted(false)
                setActiveTab('Wash')
              }}>
                🚿
                <p>Mobile Car Wash</p>
              </button>

              <button
  className="service"
  onClick={() => setActiveTab('Maintenance')}
>
  🔧
  <p>Car Maintenance</p>
</button>
              <button
  className="service"
  onClick={() => setActiveTab('Nearby')}
>
  📍
  <p>Nearby Workshops</p>
</button>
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

        {/* SOS */}
        {activeTab === 'SOS' && (
          <>
            <button className="back-button" onClick={() => setActiveTab('Home')}>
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

        {/* TOW CONFIRMATION */}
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

        {/* TOW REQUEST */}
        {activeTab === 'Tow' && !towSubmitted && (
          <>
            <button className="back-button" onClick={() => setActiveTab('Home')}>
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

        {/* FLAT TIRE */}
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

        {/* BATTERY */}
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

        {/* FUEL */}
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

            <input
              id="fuelLiters"
              type="number"
              min="5"
              max="30"
              defaultValue="10"
            />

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

        {/* CAR MAINTENANCE */}
        {activeTab === 'Maintenance' && (
          <>
            <button className="back-button" onClick={() => setActiveTab('Home')}>
              ← Back to Home
            </button>

            <h1>🔧 Car Maintenance</h1>
            <p>Keep your vehicle in excellent condition.</p>

            <h2>Choose a Service</h2>

            <div className="more">
              {[
                { name: 'Oil Change', price: 850, description: 'Engine oil and filter replacement' },
                { name: 'Brake Inspection', price: 350, description: 'Brake pads and brake system check' },
                { name: 'Engine Checkup', price: 500, description: 'General engine inspection' },
                { name: 'Full Vehicle Inspection', price: 750, description: 'Complete vehicle health check' }
              ].map((item) => (
                <button
                  key={item.name}
                  className="service"
                  onClick={() => {
                    document.getElementById('maintenanceService').value = item.name
                    document.getElementById('maintenancePrice').textContent = item.price + ' EGP'
                  }}
                >
                  <strong>{item.name}</strong>
                  <p>{item.description}</p>
                  <p>{item.price} EGP</p>
                </button>
              ))}
            </div>

            <h2>Selected Service</h2>
            <select id="maintenanceService" defaultValue="Oil Change"
              onChange={(e) => {
                const prices = {
                  'Oil Change': 850,
                  'Brake Inspection': 350,
                  'Engine Checkup': 500,
                  'Full Vehicle Inspection': 750
                }
                document.getElementById('maintenancePrice').textContent =
                  prices[e.target.value] + ' EGP'
              }}
            >
              <option>Oil Change</option>
              <option>Brake Inspection</option>
              <option>Engine Checkup</option>
              <option>Full Vehicle Inspection</option>
            </select>

            <h2>Estimated Price</h2>
            <h1 id="maintenancePrice">850 EGP</h1>

            <h2>Choose Date</h2>
            <input
              type="date"
              id="maintenanceDate"
              min={new Date().toLocaleDateString('en-CA')}
            />

            <h2>Choose Time</h2>
            <select id="maintenanceTime">
              <option>10:00 AM</option>
              <option>12:00 PM</option>
              <option>2:00 PM</option>
              <option>4:00 PM</option>
            </select>

            <h2>Service Location</h2>
            <div className="location-card">
              📍 Tagamo3, New Cairo
            </div>

            <button
              className="sos confirm-sos"
              onClick={() => {
                const date = document.getElementById('maintenanceDate').value
                const today = new Date().toLocaleDateString('en-CA')
                const service = document.getElementById('maintenanceService').value
                const time = document.getElementById('maintenanceTime').value
                const prices = {
                  'Oil Change': 850,
                  'Brake Inspection': 350,
                  'Engine Checkup': 500,
                  'Full Vehicle Inspection': 750
                }

                if (!date) {
                  alert('Please select a booking date.')
                  return
                }

                if (date < today) {
                  alert('Please select a future date.')
                  return
                }

                alert(
                  `Maintenance booking confirmed!\\nService: ${service}\\nDate: ${date}\\nTime: ${time}\\nPrice: ${prices[service]} EGP`
                )
              }}
            >
              CONFIRM MAINTENANCE BOOKING
            </button>
          </>
        )}

        {/* MOBILE CAR WASH FORM */}
        {activeTab === 'Wash' && !washBookingSubmitted && (
          <>
            <button className="back-button" onClick={() => setActiveTab('Home')}>
              ← Back to Home
            </button>

            <h1>🚿 Mobile Car Wash</h1>
            <p>We wash your car wherever it's parked.</p>

            <h2>Choose a Package</h2>

            <div className="more">
              {Object.entries(washPrices).map(([name, price]) => (
                <button
                  key={name}
                  className="service"
                  onClick={() => {
                    setWashPackage(name)
                    setWashPromo(false)
                    document.getElementById('washPromoInput').value = ''
                  }}
                  style={{
                    border: washPackage === name ? '2px solid #40C8B5' : 'none'
                  }}
                >
                  <strong>{name}</strong>
                  <p>{price} EGP</p>
                </button>
              ))}
            </div>

            <h2>Parking Location</h2>

            <div className="location-card">
              📍 Tagamo3, Gate 2
            </div>

            <h2>Choose Booking Date</h2>

            <input
              type="date"
              id="washDate"
              min={new Date().toLocaleDateString('en-CA')}
            />

            <h2>Choose Time</h2>

            <select id="washTime" defaultValue="10:00 AM">
              <option value="10:00 AM">10:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
              <option value="6:00 PM">6:00 PM</option>
            </select>

            <h2>Promo Code</h2>

            <input
              placeholder="Enter promo code"
              id="washPromoInput"
            />

            <button
              className="sos confirm-sos"
              onClick={() => {
                const promo = document.getElementById('washPromoInput').value.trim().toUpperCase()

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

            <h1>{washFinalPrice.toFixed(2)} EGP</h1>

            <button
              className="sos confirm-sos"
              onClick={() => {
                const date = document.getElementById('washDate').value
                const time = document.getElementById('washTime').value
                const today = new Date().toLocaleDateString('en-CA')

                if (!date) {
                  alert('Please select a booking date.')
                  return
                }

                if (date < today) {
                  alert('Please select a future date.')
                  return
                }

                setWashConfirmedDate(date)
                setWashConfirmedTime(time)
                setWashBookingSubmitted(true)
              }}
            >
              CONFIRM BOOKING
            </button>
          </>
        )}

        {/* MOBILE CAR WASH CONFIRMATION */}
        {activeTab === 'Wash' && washBookingSubmitted && (
          <>
            <h1>🎉 Booking Confirmed!</h1>
            <p>Your mobile car wash booking has been submitted.</p>

            <div className="emergency-warning">
              <h2>🚿 Booking Details</h2>
              <p><strong>Package:</strong> {washPackage}</p>
              <p><strong>Date:</strong> {washConfirmedDate}</p>
              <p><strong>Time:</strong> {washConfirmedTime}</p>
              <p><strong>Location:</strong> Tagamo3, Gate 2</p>
              <p><strong>Promo:</strong> {washPromo ? 'ELHAANY20 (20% off)' : 'No promo applied'}</p>
              <h1>{washFinalPrice.toFixed(2)} EGP</h1>
              <small>Final booking price</small>
            </div>

            <p>Thank you for choosing ELHAANY!</p>

            <button
              className="sos confirm-sos"
              onClick={() => {
                setWashBookingSubmitted(false)
                setWashPromo(false)
                setWashPackage('Exterior Foam Wash')
                setActiveTab('Home')
              }}
            >
              BACK TO HOME
            </button>
          </>
        )}

        
        {/* NEARBY WORKSHOPS */}
        {activeTab === 'Nearby' && (
          <>
            <button className="back-button" onClick={() => setActiveTab('Home')}>
              ← Back to Home
            </button>

            <h1>📍 Nearby Workshops</h1>
            <p>Find trusted car workshops around you.</p>

            <div className="location-card">
              📍 Your location: Tagamo3, New Cairo
            </div>

            <h2>Search Workshops</h2>

            <input
              placeholder="Search by name or service..."
              value={nearbySearch}
              onChange={(e) => setNearbySearch(e.target.value)}
            />

            <h2>Filter by Service</h2>

            <select
              value={nearbyCategory}
              onChange={(e) => setNearbyCategory(e.target.value)}
            >
              <option value="All">All Services</option>
              <option value="Oil Change">Oil Change</option>
              <option value="Tires">Tires</option>
              <option value="Battery">Battery</option>
              <option value="General Maintenance">General Maintenance</option>
            </select>

            <h2>Available Workshops</h2>

            <div className="more">
              {[
                {
                  name: 'AutoFix Pro Center',
                  rating: '4.8',
                  distance: '1.2 km',
                  status: 'Open until 10 PM',
                  services: ['Oil Change', 'Battery', 'General Maintenance'],
                  phone: '01000000001'
                },
                {
                  name: 'El-Amal Car Service',
                  rating: '4.5',
                  distance: '2.7 km',
                  status: 'Open 24 hours',
                  services: ['Tires', 'Battery', 'General Maintenance'],
                  phone: '01000000002'
                },
                {
                  name: 'Nasr Tire House',
                  rating: '4.2',
                  distance: '3.4 km',
                  status: 'Closed',
                  services: ['Tires'],
                  phone: '01000000003'
                }
              ]
                .filter((workshop) => {
                  const matchesSearch =
                    workshop.name.toLowerCase().includes(nearbySearch.toLowerCase()) ||
                    workshop.services.some(service =>
                      service.toLowerCase().includes(nearbySearch.toLowerCase())
                    )

                  const matchesCategory =
                    nearbyCategory === 'All' ||
                    workshop.services.includes(nearbyCategory)

                  return matchesSearch && matchesCategory
                })
                .map((workshop) => (
                  <div key={workshop.name} className="vehicle">
                    <div>
                      <h3>{workshop.name}</h3>
                      <p>⭐ {workshop.rating} · 📍 {workshop.distance}</p>
                      <p>{workshop.status}</p>
                      <small>{workshop.services.join(' · ')}</small>

                      <button
                        className="sos"
                        onClick={() => {
                          alert(
                            `Workshop: ${workshop.name}\nRating: ${workshop.rating}\nDistance: ${workshop.distance}\nStatus: ${workshop.status}\nServices: ${workshop.services.join(', ')}\nDemo phone: ${workshop.phone}`
                          )
                        }}
                      >
                        VIEW DETAILS
                      </button>
                    </div>
                  </div>
                ))}

              {[
                {
                  name: 'AutoFix Pro Center',
                  services: ['Oil Change', 'Battery', 'General Maintenance']
                },
                {
                  name: 'El-Amal Car Service',
                  services: ['Tires', 'Battery', 'General Maintenance']
                },
                {
                  name: 'Nasr Tire House',
                  services: ['Tires']
                }
              ].filter((workshop) => {
                const matchesSearch =
                  workshop.name.toLowerCase().includes(nearbySearch.toLowerCase()) ||
                  workshop.services.some(service =>
                    service.toLowerCase().includes(nearbySearch.toLowerCase())
                  )
                const matchesCategory =
                  nearbyCategory === 'All' ||
                  workshop.services.includes(nearbyCategory)
                return matchesSearch && matchesCategory
              }).length === 0 && (
                <p>No workshops found. Try another search or service.</p>
              )}
            </div>
          </>
        )}


        {/* GARAGE */}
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

        {/* PROFILE */}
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

      {/* BOTTOM NAVIGATION */}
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
