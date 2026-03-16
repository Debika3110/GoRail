import React from 'react';
import { useNavigate } from 'react-router-dom';

const CancelPage = () => {
  // Get booking data from localStorage
  const bookingData = JSON.parse(localStorage.getItem('viewData'));
  const navigate = useNavigate();

  // Handle refund + cancellation persistence
  const handleRefund = () => {
    alert('Refund processed successfully!');

    // ✅ Persist cancellation (remove booking data)
    localStorage.removeItem('viewData');

    // Navigate to refund confirmation page
    navigate('/refund');
  };

  return (
    <div style={styles.container}>
      <h2>Ticket Cancellation</h2>

      {bookingData ? (
        <>
          <ul style={styles.list}>
            <li><strong>Name:</strong> {bookingData.name}</li>
            <li><strong>Age:</strong> {bookingData.age}</li>
            <li><strong>Gender:</strong> {bookingData.gender}</li>
            <li><strong>Source:</strong> {bookingData.source}</li>
            <li><strong>Destination:</strong> {bookingData.destination}</li>
            <li><strong>Date:</strong> {bookingData.date}</li>
            <li><strong>PNR:</strong> {bookingData.pnr}</li>
          </ul>

          <button onClick={handleRefund} style={styles.refundButton}>
            💵 Refund & Cancel Ticket
          </button>
        </>
      ) : (
        <p style={{ textAlign: 'center', color: 'red' }}>
          No ticket found to cancel.
        </p>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '500px',
    margin: '40px auto',
    backgroundColor: '#fff3f3',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(255,0,0,0.15)',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    lineHeight: '1.8',
    fontSize: '16px',
  },
  refundButton: {
    marginTop: '20px',
    padding: '12px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    width: '100%',
  },
};

export default CancelPage;
