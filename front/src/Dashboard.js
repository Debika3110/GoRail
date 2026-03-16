import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
const [source, setSource] = useState('');
const [destination, setDestination] = useState('');
const [travelDate, setTravelDate] = useState('');
const [showSchedule, setShowSchedule] = useState(false);
const [time, setTime] = useState('');


  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();

      // Format time like digital clock: HH:MM:SS
      setTime(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/User');
  };

 const handleSearch = () => {
  if (!source || !destination || !travelDate) {
    alert('Please select source, destination and date');
    return;
  }
  setShowSchedule(true);
};


  const styles = {
    header: {
      background: 'linear-gradient(to right, #1a0033, #5a005a)',
      color: '#fff',
      padding: '20px',
      textAlign: 'center',
      position: 'relative',
      borderBottom: '5px solid orange',
    },
    logoContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '10px',
    },
    logoImage: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '2px solid #ff99cc',
      boxShadow: '0 0 10px rgba(255, 153, 204, 0.6)',
    },
    logoText: {
      fontSize: '30px',
      fontWeight: 'bold',
      color: '#ff99cc',
      fontFamily: 'Poppins, sans-serif',
      textShadow: '1px 1px 4px rgba(0,0,0,0.4)',
    },
    subHeader: {
      color: '#ffd6f5',
      fontWeight: '500',
      fontSize: '18px',
      marginTop: '8px',
    },
    dateTimeContainer: {
      position: 'absolute',
      top: '15px',
      right: '25px',
      textAlign: 'right',
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '12px 18px',
      borderRadius: '12px',
      backdropFilter: 'blur(6px)',
      boxShadow: '0 0 15px rgba(255, 255, 255, 0.25)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      minWidth: '120px',
    },
    time: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#ffd700',
      textShadow: '0 0 6px rgba(255,215,0,0.8)',
      letterSpacing: '1px',
    },
    navBar: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      backgroundColor: '#000',
      padding: '10px',
      gap: '10px',
    },
    navItem: {
      color: '#fff',
      backgroundColor: '#222',
      padding: '10px 15px',
      borderRadius: '6px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
      textDecoration: 'none',
      transition: '0.3s',
    },
    journeyMsg: {
      color: 'blue',
      textAlign: 'center',
      fontWeight: 'bold',
      padding: '10px',
    },
    searchSection: {
      backgroundColor: '#f4f4f4',
      padding: '20px',
      textAlign: 'center',
    },
    select: {
      margin: '0 8px',
      padding: '6px',
      borderRadius: '5px',
    },
    searchButton: {
      padding: '6px 16px',
      borderRadius: '5px',
      backgroundColor: '#333',
      color: '#fff',
      cursor: 'pointer',
      border: 'none',
    },
    imageContainer: {
      textAlign: 'center',
      padding: '0px',
      margin: '0 auto',
      width: '100%',
    },
    image: {
      width: '95%',
      maxWidth: '1600px',
      height: 'auto',
      borderRadius: '12px',
      boxShadow: '0 0 10px rgba(0,0,0,0.3)',
    },
    scheduleBox: {
      backgroundColor: '#fff',
      padding: '20px',
      margin: '20px auto',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      textAlign: 'center',
      maxWidth: '600px',
    },
  };

  const schedules = [
  { source: 'sivakasi', destination: 'madurai', date: '2026-03-18', number: 'SVI-MDU01', name: 'Sivakasi to Madurai Passenger', departure: '06:30 AM', arrival: '08:00 AM', class: 'General', fare: '₹40' },

  { source: 'madurai', destination: 'chennai', date: '2026-03-19', number: 'MDU-MS02', name: 'Madurai to Chennai Local', departure: '05:30 AM', arrival: '11:30 AM', class: 'Sleeper', fare: '₹180' },

  { source: 'sivakasi', destination: 'rajapalayam', date: '2026-03-20', number: 'SVKS-RPY03', name: 'Sivakasi to Rajapalayam Local', departure: '06:30 AM', arrival: '07:15 AM', class: 'General', fare: '₹30' },

  { source: 'coimbatore', destination: 'trichy', date: '2026-03-21', number: 'CBE-TPY01', name: 'Coimbatore to Trichy Express', departure: '08:00 AM', arrival: '10:30 AM', class: 'AC', fare: '₹150' },

  { source: 'chennai', destination: 'tirunelveli', date: '2026-03-22', number: 'MS-TVE02', name: 'Chennai to Tirunelveli Superfast', departure: '06:00 AM', arrival: '02:00 PM', class: 'Sleeper', fare: '₹250' },

  { source: 'madurai', destination: 'vijayawada', date: '2026-03-23', number: 'MDU-VJA01', name: 'Madurai to Vijayawada Express', departure: '04:45 AM', arrival: '08:00 PM', class: 'AC', fare: '₹450' },

  { source: 'trichy', destination: 'salem', date: '2026-03-24', number: 'TPY-SLM02', name: 'Trichy to Salem Express', departure: '09:15 AM', arrival: '11:45 AM', class: 'General', fare: '₹80' },

  { source: 'tiruvarur', destination: 'nagapattinam', date: '2026-03-25', number: 'TVR-NPM03', name: 'Tiruvarur to Nagapattinam Local', departure: '07:30 AM', arrival: '08:30 AM', class: 'General', fare: '₹20' },

  { source: 'chennai', destination: 'pondicherry', date: '2026-03-26', number: 'MS-PDY01', name: 'Chennai to Pondicherry Express', departure: '07:00 AM', arrival: '09:30 AM', class: 'Sleeper', fare: '₹100' },
];

const filteredTrains = schedules.filter(
  (train) =>
    train.source === source.toLowerCase() &&
    train.destination === destination.toLowerCase() &&
    train.date === travelDate
);


  return (
    <div>
      {/* Header Section */}
      <div style={styles.header}>
        <div style={styles.logoContainer}>
          <img
            src="/images/gorail-logo.jpg"
            alt="GoRail Logo"
            style={styles.logoImage}
          />
          <span style={styles.logoText}>GoRail</span>
        </div>
      

        {/* Only Time */}
        <div style={styles.dateTimeContainer}>
          <div style={styles.time}>{time}</div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div style={styles.navBar}>
        <Link to="/BookingForm" style={styles.navItem}>Booking Form</Link>
        <Link to="/bookingdetails" style={styles.navItem}>View Booking</Link>
        <Link to="/pnrstatus" style={styles.navItem}>PNR Status</Link>
        <Link to="/User" style={styles.navItem}>Register</Link>
        <Link to="/User" style={styles.navItem}>Login</Link>
        <Link to="/Profile" style={styles.navItem}>Profile</Link>
        <button
          style={{ ...styles.navItem, backgroundColor: '#ff4444' }}
          onClick={handleLogout}
        >
          🚪 Logout
        </button>
      </div>

      {/* Journey Message */}
      <div style={styles.journeyMsg}>Have a Safe Journey!</div>

      {/* Search Section */}
      <div style={styles.searchSection}>
        <select style={styles.select} value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="">Select Source</option>
          <option value="sivakasi">Sivakasi</option>
          <option value="madurai">Madurai</option>
          <option value="chennai">Chennai</option>
          <option value="coimbatore">Coimbatore</option>
          <option value="trichy">Trichy</option>
          <option value="tiruvarur">Tiruvarur</option>
        </select>
        to
        <select style={styles.select} value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option value="">Select Destination</option>
          <option value="madurai">Madurai</option>
          <option value="chennai">Chennai</option>
          <option value="rajapalayam">Rajapalayam</option>
          <option value="trichy">Trichy</option>
          <option value="salem">Salem</option>
          <option value="pondicherry">Pondicherry</option>
          <option value="vijayawada">Vijayawada</option>
        </select>
         <input
    type="date"
    value={travelDate}
    min={new Date().toISOString().split('T')[0]}
    onChange={(e) => setTravelDate(e.target.value)}
  />
        <button style={styles.searchButton} onClick={handleSearch}>Search</button>
      </div>

      {/* Train Schedule */}
      {showSchedule && (
        <div style={styles.scheduleBox}>
          <h3>🚆 Available Trains</h3>
          <p><strong>From:</strong> {source.charAt(0).toUpperCase() + source.slice(1)}</p>
          <p><strong>To:</strong> {destination.charAt(0).toUpperCase() + destination.slice(1)}</p>
          {filteredTrains.length === 0 ? (
            <p style={{ color: 'red' }}>No trains available for this route.</p>
          ) : (
            <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#eee' }}>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Train No</th>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Train Name</th>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Departure</th>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Arrival</th>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Class</th>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Fare</th>
                  <th style={{ padding: '10px', border: '1px solid #ccc' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrains.map((train, index) => (
                  <tr key={index}>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{train.number}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{train.name}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{train.departure}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{train.arrival}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{train.class}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>{train.fare}</td>
                    <td style={{ padding: '10px', border: '1px solid #ccc' }}>
                      <button
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#28a745',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '5px',
                          cursor: 'pointer',
                        }}
                        onClick={() => navigate('/BookingForm')}
                      >
                        Book Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Main Image */}
      <div style={styles.imageContainer}>
        <img
          src="https://www.theurbanist.org/wp-content/uploads/2022/12/New-Amtrak-Cascades-Train.jpeg"
          style={styles.image}
          alt="Train"
        />
      </div>
    </div>
  );
};

export default HomePage;
