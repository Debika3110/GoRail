import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  Wallet, 
  Banknote, 
  ShieldCheck, 
  ArrowRight, 
  Users, 
  Info,
  ChevronLeft
} from 'lucide-react';
import './PaymentPage.css';

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { bookingData = {}, pnr = "N/A" } = location.state || {};

  const [passengers, setPassengers] = useState(
    (bookingData.passengers || []).map((p, index) => ({
      id: index + 1,
      name: p.name,
      age: p.age,
      gender: p.gender,
      berth: p.berth || "No preference",
      meal: bookingData.food || "None"
    }))
  );

  const [paymentMode, setPaymentMode] = useState("Credit Card");

  const BASE_FARE = Math.floor(
    (location.state?.amount || 0) / (bookingData.passengers?.length || 1)
  );

  const ticketTotal = passengers.length * BASE_FARE;
  const convenienceFee = 25;
  const grandTotal = ticketTotal + convenienceFee;

  const handleConfirmPayment = () => {
    // Logic for actual payment processing would go here
    alert(`✅ Payment of ₹${grandTotal} successful!\nPNR: ${pnr}`);
    navigate("/Dashboard");
  };

  if (!bookingData.source) {
    return (
      <div className="error-screen">
        <Info size={48} />
        <h2>No Active Session</h2>
        <p>Your booking session has expired. Please start again.</p>
        <button onClick={() => navigate('/dashboard')}>Return to Home</button>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-container">
        
        {/* LEFT SECTION: Review */}
        <div className="payment-main-content">
          <header className="payment-header">
            <button className="back-link" onClick={() => navigate(-1)}>
              <ChevronLeft size={20} /> Back
            </button>
            <h1>Review & Payment</h1>
          </header>

          <section className="passenger-review-section">
            <div className="section-title">
              <Users size={20} />
              <span>Passenger Details</span>
            </div>
            
            {passengers.map((p, index) => (
              <div key={p.id} className="passenger-glass-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="card-header">
                  <span className="p-count">Passenger {index + 1}</span>
                  <span className="p-type">Adult</span>
                </div>
                <div className="p-grid">
                  <div className="p-info">
                    <label>Full Name</label>
                    <p>{p.name}</p>
                  </div>
                  <div className="p-info">
                    <label>Age / Gender</label>
                    <p>{p.age} Yrs, {p.gender}</p>
                  </div>
                  <div className="p-info">
                    <label>Berth</label>
                    <p>{p.berth}</p>
                  </div>
                  <div className="p-info">
                    <label>Meal</label>
                    <p>{p.meal}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <section className="payment-method-section">
            <div className="section-title">
              <CreditCard size={20} />
              <span>Payment Method</span>
            </div>
            
            <div className="payment-options">
              <div 
                className={`pay-option ${paymentMode === "Credit Card" ? 'active' : ''}`}
                onClick={() => setPaymentMode("Credit Card")}
              >
                <CreditCard size={24} />
                <span>Card</span>
              </div>
              <div 
                className={`pay-option ${paymentMode === "UPI" ? 'active' : ''}`}
                onClick={() => setPaymentMode("UPI")}
              >
                <Wallet size={24} />
                <span>UPI</span>
              </div>
              <div 
                className={`pay-option ${paymentMode === "Net Banking" ? 'active' : ''}`}
                onClick={() => setPaymentMode("Net Banking")}
              >
                <Banknote size={24} />
                <span>Banking</span>
              </div>
            </div>

            <div className="payment-details-form">
              {paymentMode === "UPI" ? (
                <div className="upi-qr-container">
                  <div className="qr-box">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GORAL-PAY-${grandTotal}`} alt="QR" />
                  </div>
                  <p>Scan QR code with any UPI App</p>
                </div>
              ) : (
                <div className="card-form-grid">
                  <div className="input-box full">
                    <label>Card Number</label>
                    <input type="text" placeholder="XXXX XXXX XXXX XXXX" />
                  </div>
                  <div className="input-box">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" />
                  </div>
                  <div className="input-box">
                    <label>CVV</label>
                    <input type="password" placeholder="***" />
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT SECTION: Fare Summary */}
        <aside className="payment-sidebar">
          <div className="fare-summary-card">
            <h3>Fare Summary</h3>
            
            <div className="route-preview">
              <div className="r-city">
                <span>{bookingData.source}</span>
              </div>
              <div className="r-line">
                <ArrowRight size={16} />
              </div>
              <div className="r-city">
                <span>{bookingData.destination}</span>
              </div>
            </div>

            <div className="booking-meta">
              <span>{bookingData.date}</span>
              <span>•</span>
              <span>{bookingData.coachType}</span>
            </div>

            <div className="bill-details">
              <div className="bill-row">
                <span>Ticket Fare ({passengers.length} Adult)</span>
                <span>₹{ticketTotal}</span>
              </div>
              <div className="bill-row">
                <span>Convenience Fee</span>
                <span>₹{convenienceFee}</span>
              </div>
              <div className="bill-row total">
                <span>Total Amount</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <button className="final-pay-btn" onClick={handleConfirmPayment}>
              Pay ₹{grandTotal}
            </button>

            <div className="secure-footer">
              <ShieldCheck size={14} />
              <span>Secure SSL Encrypted Transaction</span>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default PaymentPage;