import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BookingForm = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ── Pull everything passed from HomePage / dashboard ──
  const stateData = location.state || {};
  const preSource      = stateData.source      || '';
  const preDestination = stateData.destination || '';
  const preDate        = stateData.date        || '';
  const preTrain       = stateData.train       || null;   // { number, name, departure, arrival, class }

  const [passengers, setPassengers] = useState([
    { name: '', age: '', gender: '', berth: '' }
  ]);

  // date is fixed from dashboard — not editable
  const [formData] = useState({
    date: preDate,
    coachType: preTrain?.class || 'Sleeper',
  });

  // Coach type driven by selected train class but still user-switchable via sidebar if they came directly
  const [coachType, setCoachType] = useState(preTrain?.class || 'Sleeper');

  const [pnr, setPnr] = useState('');
  const [expanded, setExpanded] = useState([0]);
  const [selectedMeal, setSelectedMeal] = useState({ name: 'none', price: 0 });

  const coachOptions = [
    { name: 'Sleeper',    price: 200 },
    { name: 'AC',         price: 800 },
    { name: 'General',    price: 100 },
    { name: 'Chair Car',  price: 400 },
  ];

  const mealOptions = [
    { name: 'none',           label: 'No meal',         desc: 'Skip catering and carry your own food.',            emoji: '🚫', tag: 'Skip',    tagType: 'none',   price: 0   },
    { name: 'Veg',            label: 'Veg thali',       desc: 'Dal, rice, roti, sabzi, raita, papad & sweet.',     emoji: '🍱', tag: 'Veg',     tagType: 'veg',    price: 80  },
    { name: 'Paneer Special', label: 'Paneer special',  desc: 'Butter paneer, jeera rice, naan, salad & dessert.', emoji: '🧀', tag: 'Veg',     tagType: 'veg',    price: 110 },
    { name: 'Non-Veg',        label: 'Chicken biryani', desc: 'Fragrant basmati biryani, raita, salan & dessert.', emoji: '🍗', tag: 'Non-veg', tagType: 'nonveg', price: 120 },
  ];

  const handlePassengerChange = (index, e) => {
    const updated = [...passengers];
    updated[index][e.target.name] = e.target.value;
    setPassengers(updated);
  };

  const addPassenger = () => {
    const newIndex = passengers.length;
    setPassengers([...passengers, { name: '', age: '', gender: '', berth: '' }]);
    setExpanded([...expanded, newIndex]);
  };

  const removePassenger = (index) => {
    const updated = passengers.filter((_, i) => i !== index);
    setPassengers(updated);
    setExpanded(expanded.filter(i => i !== index).map(i => i > index ? i - 1 : i));
  };

  const toggleExpanded = (index) => {
    setExpanded(expanded.includes(index)
      ? expanded.filter(i => i !== index)
      : [...expanded, index]
    );
  };

  const generatePNR = () => Math.floor(1000000000 + Math.random() * 9000000000).toString();

  const selectedCoachPrice = coachOptions.find(c => c.name === coachType)?.price || 0;
  const baseFare    = selectedCoachPrice * passengers.length;
  const mealTotal   = selectedMeal.price * passengers.length;
  const reservation = 40;
  const gst         = Math.round((baseFare + mealTotal) * 0.05);
  const grandTotal  = baseFare + mealTotal + reservation + gst;

  const capitalize = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!preDate) {
      alert('Travel date missing. Please go back and search for a train first.');
      return;
    }

    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.name || !p.age || !p.gender) {
        alert(`Fill all details for Passenger ${i + 1}`);
        return;
      }
    }

    const cleanedPassengers = passengers.map(p => ({
      name:   p.name.trim(),
      age:    Number(p.age),
      gender: p.gender,
      berth:  p.berth || 'No preference',
    }));

    const bookingData = {
      passengers:  cleanedPassengers,
      date:        preDate,
      coachType:   coachType,
      food:        selectedMeal.name === 'none' ? 'None' : selectedMeal.name,
      source:      preSource      || 'N/A',
      destination: preDestination || 'N/A',
      trainNumber: preTrain?.number    || '',
      trainName:   preTrain?.name      || 'GoRail Express',
      departure:   preTrain?.departure || '',
      arrival:     preTrain?.arrival   || '',
    };

    try {
      const response = await fetch('http://localhost:5008/api/bookings', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(bookingData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Backend Error:', errorData);
        alert(errorData.error || 'Booking failed');
        return;
      }

      const generatedPNR = generatePNR();
      setPnr(generatedPNR);

      const finalData = {
        ...bookingData,
        pnr:         generatedPNR,
        totalAmount: grandTotal,
      };

      const existing = JSON.parse(localStorage.getItem('allBookings')) || [];
      existing.push(finalData);
      localStorage.setItem('allBookings', JSON.stringify(existing));

      navigate('/PaymentPage', {
        state: {
          bookingData: finalData,
          pnr:    generatedPNR,
          amount: grandTotal,
        }
      });

    } catch (err) {
      console.error('Error submitting booking:', err);
      alert('Server not reachable');
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <style>{`
        @keyframes floatBg { 0%{transform:translateY(0)} 50%{transform:translateY(-20px)} 100%{transform:translateY(0)} }
        .pax-card { background:#fff; border:0.5px solid #e0e0e0; border-radius:12px; margin-bottom:12px; overflow:hidden; }
        .pax-header { display:flex; align-items:center; justify-content:space-between; padding:14px 16px; cursor:pointer; user-select:none; }
        .pax-body { padding:16px; border-top:0.5px solid #e0e0e0; }
        .coach-opt { border:0.5px solid #e0e0e0; border-radius:8px; padding:10px 6px; cursor:pointer; text-align:center; transition:border-color 0.15s; }
        .coach-opt:hover { border-color:#bdbdbd; }
        .coach-opt.selected { border:2px solid #1976d2; background:#E3F2FD; }
        .meal-card { border:0.5px solid #e0e0e0; border-radius:12px; overflow:hidden; cursor:pointer; transition:border-color 0.15s; }
        .meal-card:hover { border-color:#bdbdbd; }
        .meal-card.selected { border:2px solid #1976d2; }
        .add-pax-btn { display:flex; align-items:center; gap:8px; padding:10px 16px; border:1px dashed #90CAF9; border-radius:8px; background:transparent; cursor:pointer; color:#1976d2; font-size:13px; font-weight:500; width:100%; }
        .add-pax-btn:hover { background:#E3F2FD; }
        .form-input { width:100%; padding:8px 10px; border:0.5px solid #bdbdbd; border-radius:8px; font-size:13px; background:#fff; color:#212121; outline:none; box-sizing:border-box; }
        .form-input:focus { border-color:#1976d2; box-shadow:0 0 0 2px #E3F2FD; }
        .form-input:disabled { background:#f5f5f5; color:#757575; cursor:not-allowed; }
        .proceed-btn { width:100%; padding:14px; background:#1976d2; color:#fff; border:none; border-radius:8px; font-size:15px; font-weight:500; cursor:pointer; }
        .proceed-btn:hover { background:#1565C0; }
        .remove-btn { font-size:11px; color:#c62828; cursor:pointer; padding:2px 8px; border:0.5px solid #EF9A9A; border-radius:6px; background:transparent; }
        .remove-btn:hover { background:#FFEBEE; }
      `}</style>

      <button style={styles.backBtn} onClick={() => navigate('/dashboard')}>
        ⬅ Dashboard
      </button>

      <form onSubmit={handleSubmit} style={styles.layout}>

        {/* ── LEFT COLUMN ── */}
        <div style={styles.leftCol}>

          {/* Journey Summary — read-only, pulled from dashboard */}
          <div style={styles.card}>
            <div style={styles.sectionTitle}>Journey details</div>

            {/* Route strip */}
            <div style={styles.routeStrip}>
              <div style={styles.routeBox}>
                <div style={styles.routeLabel}>From</div>
                <div style={styles.routeValue}>{capitalize(preSource) || '—'}</div>
              </div>
              <div style={{ fontSize: 22, color: '#1976d2', fontWeight: 500 }}>→</div>
              <div style={styles.routeBox}>
                <div style={styles.routeLabel}>To</div>
                <div style={styles.routeValue}>{capitalize(preDestination) || '—'}</div>
              </div>
              <div style={styles.routeBox}>
                <div style={styles.routeLabel}>Date</div>
                <div style={styles.routeValue}>{preDate || '—'}</div>
              </div>
            </div>

            {/* Train info strip (if came from search) */}
            {preTrain && (
              <div style={styles.trainStrip}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: '#212121' }}>{preTrain.name}</div>
                  <div style={{ fontSize: 11, color: '#757575', marginTop: 2 }}>{preTrain.number}</div>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: '#757575' }}>Dep</div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#212121' }}>{preTrain.departure}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: '#757575' }}>Arr</div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#212121' }}>{preTrain.arrival}</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: '#757575' }}>Class</div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#1976d2' }}>{preTrain.class}</div>
                  </div>
                </div>
              </div>
            )}

            {!preTrain && !preDate && (
              <div style={{ fontSize: 12, color: '#e57373', padding: '8px 12px', background: '#FFF3F3', borderRadius: 8, marginTop: 8 }}>
                ⚠️ No journey selected. <span style={{ cursor: 'pointer', color: '#1976d2', textDecoration: 'underline' }} onClick={() => navigate('/dashboard')}>Go back to search</span>
              </div>
            )}
          </div>

          {/* Coach selector — defaults to train class but can override */}
          <div style={styles.card}>
            <div style={styles.sectionTitle}>Coach class</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
              {coachOptions.map(c => (
                <div
                  key={c.name}
                  className={`coach-opt${coachType === c.name ? ' selected' : ''}`}
                  onClick={() => setCoachType(c.name)}
                >
                  <div style={{ fontSize: 12, fontWeight: 500, color: '#212121' }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: '#757575', marginTop: 2 }}>₹{c.price}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Passengers */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={styles.sectionTitle}>Passengers</div>
                <div style={{ fontSize: 12, color: '#757575', marginTop: 2 }}>
                  {passengers.length} traveller{passengers.length !== 1 ? 's' : ''} added
                </div>
              </div>
            </div>
          </div>

          {passengers.map((p, index) => (
            <div key={index} className="pax-card">
              <div className="pax-header" onClick={() => toggleExpanded(index)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={styles.paxBadge}>{index + 1}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: '#212121' }}>
                      {p.name || `Passenger ${index + 1}`}
                    </div>
                    <div style={{ fontSize: 12, color: '#757575', marginTop: 1 }}>
                      {p.age ? `${p.age} yrs` : ''}{p.gender ? ` · ${p.gender}` : ''}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {index > 0 && (
                    <button type="button" className="remove-btn"
                      onClick={e => { e.stopPropagation(); removePassenger(index); }}>
                      Remove
                    </button>
                  )}
                  <span style={{ fontSize: 11, color: '#9e9e9e', transition: 'transform 0.2s', display: 'inline-block', transform: expanded.includes(index) ? 'rotate(180deg)' : 'none' }}>
                    ▼
                  </span>
                </div>
              </div>

              {expanded.includes(index) && (
                <div className="pax-body">
                  <div style={{ marginBottom: 12 }}>
                    <div style={styles.fieldLabel}>Full name (as on ID)</div>
                    <input name="name" value={p.name} placeholder="e.g. Rahul Sharma"
                      onChange={e => handlePassengerChange(index, e)} className="form-input" />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                    <div>
                      <div style={styles.fieldLabel}>Age</div>
                      <input type="number" name="age" value={p.age} placeholder="25"
                        onChange={e => handlePassengerChange(index, e)} className="form-input" />
                    </div>
                    <div>
                      <div style={styles.fieldLabel}>Gender</div>
                      <select name="gender" value={p.gender}
                        onChange={e => handlePassengerChange(index, e)} className="form-input">
                        <option value="">Select</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <div style={styles.fieldLabel}>Berth preference</div>
                      <select name="berth" value={p.berth}
                        onChange={e => handlePassengerChange(index, e)} className="form-input">
                        <option value="">No preference</option>
                        <option>Lower</option>
                        <option>Middle</option>
                        <option>Upper</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          <button type="button" onClick={addPassenger} className="add-pax-btn">
            <span style={styles.plusIcon}>+</span>
            Add another passenger
          </button>

          {/* Meal selection */}
          <div style={{ ...styles.card, marginTop: 20 }}>
            <div style={styles.sectionTitle}>Gourmet meal selection</div>
            <div style={{ fontSize: 12, color: '#757575', marginBottom: 16 }}>Optional — charged per passenger</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {mealOptions.map(m => (
                <div key={m.name}
                  className={`meal-card${selectedMeal.name === m.name ? ' selected' : ''}`}
                  onClick={() => setSelectedMeal({ name: m.name, price: m.price })}>
                  <div style={{
                    height: 88, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36,
                    background: m.tagType === 'veg' ? '#F1F8E9' : m.tagType === 'nonveg' ? '#FBE9E7' : m.name === 'Paneer Special' ? '#FFF8E1' : '#F5F5F5'
                  }}>{m.emoji}</div>
                  <div style={{ padding: '10px 12px' }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: '#212121', marginBottom: 3 }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: '#757575', marginBottom: 8, lineHeight: 1.5 }}>{m.desc}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{
                        fontSize: 10, padding: '2px 8px', borderRadius: 100, fontWeight: 500,
                        background: m.tagType === 'veg' ? '#E8F5E9' : m.tagType === 'nonveg' ? '#FBE9E7' : '#F5F5F5',
                        color:      m.tagType === 'veg' ? '#2E7D32' : m.tagType === 'nonveg' ? '#BF360C' : '#616161'
                      }}>{m.tag}</span>
                      <span style={{ fontSize: 13, fontWeight: 500, color: '#212121' }}>
                        ₹{m.price}
                        {selectedMeal.name === m.name && (
                          <span style={{ marginLeft: 6, background: '#1976d2', color: '#fff', borderRadius: '50%', padding: '1px 5px', fontSize: 11 }}>✓</span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div style={styles.sidebar}>
          <div style={styles.priceCard}>
            <div style={{ fontSize: 16, fontWeight: 500, color: '#212121', marginBottom: 4 }}>Live price breakdown</div>
            <div style={{ fontSize: 12, color: '#9e9e9e', marginBottom: 18 }}>Updates as you fill in details</div>

            {/* Journey strip */}
            <div style={styles.journeyStrip}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 16, fontWeight: 500, color: '#212121' }}>{capitalize(preSource) || 'SRC'}</span>
                <span style={{ color: '#9e9e9e', fontSize: 13 }}>→</span>
                <span style={{ fontSize: 16, fontWeight: 500, color: '#212121' }}>{capitalize(preDestination) || 'DST'}</span>
              </div>
              <div style={{ fontSize: 11, color: '#9e9e9e', marginTop: 5 }}>
                {preTrain?.name || 'GoRail Express'} · {coachType} · {passengers.length} pax
              </div>
              {preDate && <div style={{ fontSize: 11, color: '#9e9e9e', marginTop: 2 }}>{preDate}</div>}
            </div>

            {/* Price lines */}
            {[
              { label: 'Base fare',      sub: `${passengers.length} pax × ₹${selectedCoachPrice}`, value: `₹${baseFare}` },
              { label: 'Meal charges',   sub: selectedMeal.price === 0 ? 'No meal selected' : `${passengers.length} pax × ₹${selectedMeal.price}`, value: `₹${mealTotal}` },
              { label: 'Reservation fee', sub: 'Per ticket',          value: '₹40' },
              { label: 'GST (5%)',        sub: 'On base + meals',     value: `₹${gst}` },
            ].map((row, i, arr) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '9px 0', borderBottom: i < arr.length - 1 ? '0.5px solid #f0f0f0' : 'none'
              }}>
                <div>
                  <div style={{ fontSize: 13, color: '#757575' }}>{row.label}</div>
                  <div style={{ fontSize: 11, color: '#9e9e9e', marginTop: 2 }}>{row.sub}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#212121' }}>{row.value}</div>
              </div>
            ))}

            {/* Grand total */}
            <div style={styles.grandTotal}>
              <div style={{ fontSize: 13, color: '#1565C0', fontWeight: 500 }}>Grand total</div>
              <div style={{ fontSize: 22, fontWeight: 500, color: '#1565C0' }}>₹{grandTotal}</div>
            </div>

            <button type="submit" className="proceed-btn">Proceed to Payment</button>

            <div style={styles.infoNote}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1976d2', flexShrink: 0, marginTop: 5 }} />
              <div style={{ fontSize: 11, color: '#9e9e9e', lineHeight: 1.6 }}>
                Prices include all IRCTC service charges. Refund policy applies per class booked.
              </div>
            </div>

            {pnr && (
              <div style={{ marginTop: 12, textAlign: 'center', fontSize: 13, color: '#1976d2', fontWeight: 500, background: '#E3F2FD', borderRadius: 8, padding: '8px 12px' }}>
                PNR: {pnr}
              </div>
            )}
          </div>
        </div>

      </form>
    </div>
  );
};

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg,#e3f2fd,#bbdefb)',
    padding: '24px',
    paddingTop: '64px',
    boxSizing: 'border-box',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: 24,
    maxWidth: 1100,
    margin: '0 auto',
    alignItems: 'start',
  },
  leftCol: {},
  sidebar: { position: 'sticky', top: 24 },
  card: {
    background: '#fff', border: '0.5px solid #e0e0e0',
    borderRadius: 12, padding: 20, marginBottom: 16,
  },
  priceCard: {
    background: '#fff', border: '0.5px solid #e0e0e0',
    borderRadius: 12, padding: 20,
  },
  sectionTitle: { fontSize: 16, fontWeight: 500, color: '#212121', marginBottom: 14 },
  fieldLabel: { fontSize: 12, color: '#757575', fontWeight: 500, marginBottom: 5 },
  paxBadge: {
    width: 32, height: 32, borderRadius: '50%', background: '#E3F2FD',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 13, fontWeight: 500, color: '#1976d2',
  },
  plusIcon: {
    width: 20, height: 20, borderRadius: '50%', background: '#E3F2FD',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 15, color: '#1976d2', lineHeight: 1,
  },
  routeStrip: {
    display: 'flex', alignItems: 'center', gap: 16,
    background: '#F5F5F5', borderRadius: 10, padding: '14px 16px',
    marginBottom: 12,
  },
  routeBox: { display: 'flex', flexDirection: 'column', gap: 2 },
  routeLabel: { fontSize: 11, color: '#9e9e9e' },
  routeValue: { fontSize: 15, fontWeight: 500, color: '#212121' },
  trainStrip: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: '#E3F2FD', borderRadius: 10, padding: '12px 16px',
  },
  journeyStrip: {
    background: '#F5F5F5', borderRadius: 8, padding: '12px 14px', marginBottom: 18,
  },
  grandTotal: {
    background: '#E3F2FD', borderRadius: 8, padding: '14px 16px',
    margin: '16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  infoNote: {
    display: 'flex', alignItems: 'flex-start', gap: 8,
    padding: '10px 12px', background: '#FAFAFA', borderRadius: 8, marginTop: 12,
  },
  backBtn: {
    position: 'fixed', top: 20, left: 20, background: '#1976d2', color: '#fff',
    border: 'none', padding: '8px 14px', borderRadius: 8, cursor: 'pointer',
    zIndex: 100, fontSize: 13,
  },
};

export default BookingForm;