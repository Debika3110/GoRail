import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PNRStatus = () => {
  const [pnr, setPnr] = useState('');
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const checkPNRStatus = () => {
    if (!pnr.trim()) {
      setError('Enter a valid PNR');
      setBooking(null);
      return;
    }

    setError('');

    try {
      const stored = JSON.parse(localStorage.getItem('allBookings')) || [];

      const found = stored.find(
        (b) => b.pnr === pnr.trim()
      );

      if (!found) {
        setBooking(null);
        setError('No booking found for this PNR');
        return;
      }

      // ✅ Assign seat if not present
      if (!found.passengers[0].seat) {
        found.passengers = found.passengers.map((p, i) => ({
          ...p,
          seat: `S-${Math.floor(Math.random() * 60) + 1}`
        }));

        // update storage
        const updated = stored.map(b =>
          b.pnr === found.pnr ? found : b
        );
        localStorage.setItem('allBookings', JSON.stringify(updated));
      }

      setBooking(found);

    } catch {
      setError('Error reading booking data');
    }
  };

  return (
    <div style={styles.page}>
      
      <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>
        ⬅ Back
      </button>

      <div style={styles.card}>
        <h2 style={styles.title}>PNR Status</h2>

        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Enter PNR Number"
            value={pnr}
            onChange={(e) => setPnr(e.target.value)}
            style={styles.input}
          />
          <button onClick={checkPNRStatus} style={styles.searchBtn}>
            Check
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {booking && (
          <div style={styles.resultCard}>
            <h3>✅ Booking Confirmed</h3>

            <p><strong>Train:</strong> {booking.trainName}</p>
            <p><strong>Route:</strong> {booking.source} → {booking.destination}</p>
            <p><strong>Date:</strong> {booking.date} | {booking.time}</p>
            <p><strong>Coach:</strong> {booking.coachType}</p>
            <p><strong>PNR:</strong> {booking.pnr}</p>

            <h4 style={{ marginTop: '15px' }}>Passengers</h4>

            {booking.passengers.map((p, i) => (
              <div key={i} style={styles.passenger}>
                <span>{p.name} ({p.age}, {p.gender})</span>
                <span>{p.seat}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1e3c72, #2a5298)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'sans-serif'
  },

  card: {
    background: '#fff',
    padding: '30px',
    borderRadius: '15px',
    width: '400px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
  },

  title: {
    textAlign: 'center',
    marginBottom: '20px'
  },

  searchBox: {
    display: 'flex',
    gap: '10px'
  },

  input: {
    flex: 1,
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc'
  },

  searchBtn: {
    padding: '12px 15px',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  },

  resultCard: {
    marginTop: '20px',
    padding: '15px',
    background: '#f8f9fa',
    borderRadius: '10px'
  },

  passenger: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '6px 0',
    borderBottom: '1px solid #ddd'
  },

  error: {
    color: 'red',
    marginTop: '10px',
    textAlign: 'center'
  },

  backBtn: {
    position: 'fixed',
    top: '20px',
    left: '20px',
    padding: '8px 14px',
    background: '#fff',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer'
  }
};

export default PNRStatus;