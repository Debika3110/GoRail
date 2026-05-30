import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BookingDetails = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('allBookings');
    if (stored) {
      setBookings(JSON.parse(stored));
    } else {
      const single = localStorage.getItem('viewData');
      if (single) setBookings([JSON.parse(single)]);
    }
  }, []);

  const capitalize = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

  const handleCancel = (booking) => {
    const confirmCancel = window.confirm('Proceed to cancel and view refund?');
    if (!confirmCancel) return;

    const refundData = {
      pnr: booking.pnr,
      refundAmount: 250,
      ...booking
    };

    localStorage.setItem('refundData', JSON.stringify(refundData));
    navigate('/refund', { state: { booking: refundData } });
  };

  return (
    <>
      <style>{`
        @keyframes rise {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 0.6; }
          100% { transform: translateY(-800px); opacity: 0; }
        }
        @keyframes slideUp {
          from { transform: translateY(60px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      <button style={styles.backButton} onClick={() => navigate('/dashboard')}>⬅ Back</button>

      <div style={styles.container}>

        {/* Background bubbles */}
        <div style={styles.bubbles}>
          {[...Array(10)].map((_, i) => (
            <span key={i} style={{
              ...styles.bubble,
              left: `${i * 10}%`,
              animation: `rise ${6 + i}s linear infinite`,
              animationDelay: `${i * 0.5}s`
            }} />
          ))}
        </div>

        {bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <div key={index} style={styles.ticket}>

              {/* Header */}
              <div style={styles.header}>
                <h2 style={styles.title}>INDIAN RAILWAYS E-TICKET</h2>
                <p style={styles.train}>{booking.trainName || 'GoRail Express'}</p>
                {booking.trainNumber && (
                  <p style={{ fontSize: 12, color: '#555', margin: '2px 0 0' }}>Train No: {booking.trainNumber}</p>
                )}
                <p style={styles.pnr}>PNR: {booking.pnr}</p>
              </div>

              {/* Route */}
              <div style={styles.section}>
                <div style={styles.row}>
                  <span>From</span>
                  <span style={{ fontWeight: 600 }}>{capitalize(booking.source) || '—'}</span>
                </div>
                <div style={styles.row}>
                  <span>To</span>
                  <span style={{ fontWeight: 600 }}>{capitalize(booking.destination) || '—'}</span>
                </div>
                <div style={styles.row}><span>Coach</span><span>{booking.coachType}</span></div>
                {booking.departure && (
                  <div style={styles.row}><span>Departure</span><span>{booking.departure}</span></div>
                )}
                {booking.arrival && (
                  <div style={styles.row}><span>Arrival</span><span>{booking.arrival}</span></div>
                )}
              </div>

              <div style={styles.divider}></div>

              {/* Passengers */}
              <div style={styles.section}>
                <strong>Passengers:</strong>
                {booking.passengers?.length > 0 ? (
                  booking.passengers.map((p, i) => (
                    <div key={i} style={styles.passengerBlock}>
                      <div style={styles.row}><span>Name</span><span>{p.name}</span></div>
                      <div style={styles.row}><span>Age</span><span>{p.age}</span></div>
                      <div style={styles.row}><span>Gender</span><span>{p.gender}</span></div>
                      <div style={styles.row}><span>Berth</span><span>{p.berth || 'No preference'}</span></div>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: 12, color: '#777' }}>No passenger data</p>
                )}
              </div>

              <div style={styles.divider}></div>

              {/* Journey info */}
              <div style={styles.section}>
                <div style={styles.row}><span>Date</span><span>{booking.date}</span></div>
                <div style={styles.row}><span>Food</span><span>{booking.food || 'None'}</span></div>
                {booking.totalAmount && (
                  <div style={{ ...styles.row, marginTop: 6, borderTop: '1px solid #eee', paddingTop: 8 }}>
                    <span style={{ fontWeight: 600 }}>Total Paid</span>
                    <span style={{ fontWeight: 700, color: '#1976d2', fontSize: 16 }}>₹{booking.totalAmount}</span>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div style={styles.footer}>
                <button style={styles.downloadBtn} onClick={() => window.print()}>Download Ticket</button>
                <button style={styles.cancelBtn} onClick={() => handleCancel(booking)}>Cancel Ticket</button>
                <p style={styles.note}>Have a safe journey 🚆</p>
              </div>

            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center' }}>
            <p style={styles.noData}>No booking data found.</p>
            <button onClick={() => navigate('/dashboard')} style={{
              marginTop: 16, padding: '10px 24px', background: '#1976d2', color: '#fff',
              border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14,
            }}>Search & Book a Train</button>
          </div>
        )}
      </div>
    </>
  );
};

const styles = {
  container: {
    minHeight: '100vh', display: 'flex', flexWrap: 'wrap',
    gap: '20px', justifyContent: 'center', alignItems: 'center',
    background: 'linear-gradient(135deg, #1e1e2f, #2c2c54)', position: 'relative',
    padding: '60px 16px 40px',
  },
  bubbles: { position: 'absolute', width: '100%', height: '100%' },
  bubble: {
    position: 'absolute', bottom: '-100px', width: '40px', height: '40px',
    background: 'rgba(255,255,255,0.1)', borderRadius: '50%',
  },
  ticket: {
    width: '420px', background: 'rgba(255,255,255,0.95)', borderRadius: '10px',
    padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    zIndex: 2, animation: 'slideUp 0.6s ease',
  },
  header: { textAlign: 'center', borderBottom: '2px solid #000', paddingBottom: '10px' },
  title: { margin: 0, fontSize: '18px' },
  train: { fontWeight: 'bold', margin: '4px 0 0' },
  pnr: { color: '#d32f2f', fontWeight: 'bold' },
  section: { marginTop: '10px' },
  row: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '14px' },
  passengerBlock: { marginTop: 8, borderBottom: '1px dashed #ccc', paddingBottom: 6 },
  divider: { margin: '10px 0', borderTop: '1px dashed #000' },
  footer: { textAlign: 'center', marginTop: '10px' },
  downloadBtn: {
    padding: '8px 12px', background: '#1976d2', color: '#fff',
    border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px',
  },
  cancelBtn: {
    padding: '8px 12px', background: '#e53935', color: '#fff',
    border: 'none', borderRadius: '5px', cursor: 'pointer',
  },
  note: { fontSize: '12px', marginTop: '8px' },
  backButton: {
    position: 'fixed', top: '20px', right: '20px', background: '#1976d2', color: '#fff',
    border: 'none', borderRadius: '25px', padding: '10px 20px', cursor: 'pointer', zIndex: 3,
  },
  noData: { color: 'white', fontSize: 16 },
};

export default BookingDetails;