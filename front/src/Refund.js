import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Refund = () => {
  const [refundStatus, setRefundStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refundData, setRefundData] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Get refund data from localStorage
    let data = JSON.parse(localStorage.getItem('refundData'));

    // ✅ FIX: If refundAmount is missing or wrong → calculate dynamically
    if (data && (!data.refundAmount || data.refundAmount === 250)) {
      const allBookings = JSON.parse(localStorage.getItem('allBookings')) || [];

      const booking = allBookings.find(b => b.pnr === data.pnr);

      if (booking) {
        const refundAmount = Math.round(booking.totalAmount * 0.8); // 80% refund

        data = {
          ...data,
          refundAmount
        };

        // update localStorage with correct amount
        localStorage.setItem('refundData', JSON.stringify(data));
      }
    }

    if (data) {
      setRefundData(data);
    }

    // Simulate API call
    setTimeout(() => {
      setRefundStatus('success'); // success | pending | failed
      setLoading(false);

      // ✅ DELETE BOOKING AFTER SUCCESS
      if (data) {
        let allBookings = JSON.parse(localStorage.getItem('allBookings')) || [];

        const updatedBookings = allBookings.filter(
          (b) => b.pnr !== data.pnr
        );

        localStorage.setItem('allBookings', JSON.stringify(updatedBookings));

        localStorage.removeItem('viewData');
      }

    }, 2000);
  }, []);

  const renderStatus = () => {
    if (loading) {
      return (
        <div style={styles.loaderContainer}>
          <div style={styles.loader}></div>
          <p>Processing your refund...</p>
        </div>
      );
    }

    if (refundStatus === 'success') {
      return (
        <div style={styles.success}>
          <h3>✅ Refund Successful</h3>
          <p>
            ₹{refundData?.refundAmount || 0} has been refunded for PNR:{" "}
            <strong>{refundData?.pnr}</strong>
          </p>
          <p style={styles.subText}>
            Amount will reflect in 3-5 business days
          </p>
        </div>
      );
    }

    if (refundStatus === 'pending') {
      return (
        <div style={styles.pending}>
          <h3>⏳ Refund Pending</h3>
          <p>Your refund is under process. Please wait.</p>
        </div>
      );
    }

    return (
      <div style={styles.failed}>
        <h3>❌ Refund Failed</h3>
        <p>Something went wrong. Please try again.</p>
      </div>
    );
  };

  return (
    <>
      <style>
        {`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        `}
      </style>

      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={styles.title}>Refund Status</h2>

          {renderStatus()}

          <button
            style={styles.button}
            onClick={() => navigate('/')}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    background: '#fff',
    padding: '30px',
    borderRadius: '16px',
    width: '400px',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    animation: 'fadeIn 0.5s ease',
  },

  title: {
    marginBottom: '20px',
    color: '#333',
  },

  loaderContainer: {
    marginTop: '20px',
  },

  loader: {
    width: '40px',
    height: '40px',
    border: '4px solid #ddd',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 10px',
  },

  success: {
    color: '#2e7d32',
  },

  pending: {
    color: '#f9a825',
  },

  failed: {
    color: '#c62828',
  },

  subText: {
    fontSize: '12px',
    color: '#777',
    marginTop: '5px',
  },

  button: {
    marginTop: '25px',
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #36d1dc, #5b86e5)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
};

export default Refund;