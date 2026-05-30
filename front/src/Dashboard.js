import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const [time, setTime] = useState('');
  const isLoggedIn = !!localStorage.getItem('token');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const carouselImages = [
    { url: 'images/image1.avif', caption: 'Travel across Tamil Nadu', sub: 'Fast · Affordable · Comfortable' },
    { url: 'images/image5.avif', caption: 'Rajdhani Express', sub: 'Premium · High Speed · Pan India' },
    { url: 'images/image3.avif', caption: 'Shatabdi Express', sub: 'Superfast · Air-Conditioned · Punctual' },
    { url: 'images/image4.avif', caption: 'Vande Bharat Express', sub: 'Modern · Semi-High Speed · Innovative' },
    { url: 'images/image5.avif', caption: 'Chennai Central', sub: 'Gateway to South India · Historic Hub' },
  ];

  const goToSlide = (index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 600);
  };

  const prevSlide = () => goToSlide((currentSlide - 1 + carouselImages.length) % carouselImages.length);
  const nextSlide = () => goToSlide((currentSlide + 1) % carouselImages.length);

  useEffect(() => {
    const autoPlay = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(autoPlay);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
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

  const schedules = [
    { source: 'sivakasi', destination: 'madurai', date: '2026-04-18', number: 'SVI-MDU01', name: 'Sivakasi to Madurai Passenger', departure: '06:30 AM', arrival: '08:00 AM', class: 'General' },
    { source: 'madurai', destination: 'chennai', date: '2026-04-19', number: 'MDU-MS02', name: 'Madurai to Chennai Local', departure: '05:30 AM', arrival: '11:30 AM', class: 'Sleeper' },
    { source: 'sivakasi', destination: 'rajapalayam', date: '2026-04-20', number: 'SVKS-RPY03', name: 'Sivakasi to Rajapalayam Local', departure: '06:30 AM', arrival: '07:15 AM', class: 'General' },
    { source: 'coimbatore', destination: 'trichy', date: '2026-04-21', number: 'CBE-TPY01', name: 'Coimbatore to Trichy Express', departure: '08:00 AM', arrival: '10:30 AM', class: 'AC' },
    { source: 'chennai', destination: 'tirunelveli', date: '2026-04-22', number: 'MS-TVE02', name: 'Chennai to Tirunelveli Superfast', departure: '06:00 AM', arrival: '02:00 PM', class: 'Sleeper' },
    { source: 'madurai', destination: 'vijayawada', date: '2026-04-23', number: 'MDU-VJA01', name: 'Madurai to Vijayawada Express', departure: '04:45 AM', arrival: '08:00 PM', class: 'AC' },
    { source: 'trichy', destination: 'salem', date: '2026-04-24', number: 'TPY-SLM02', name: 'Trichy to Salem Express', departure: '09:15 AM', arrival: '11:45 AM', class: 'General' },
    { source: 'tiruvarur', destination: 'nagapattinam', date: '2026-04-25', number: 'TVR-NPM03', name: 'Tiruvarur to Nagapattinam Local', departure: '07:30 AM', arrival: '08:30 AM', class: 'General' },
    { source: 'chennai', destination: 'pondicherry', date: '2026-04-26', number: 'MS-PDY01', name: 'Chennai to Pondicherry Express', departure: '07:00 AM', arrival: '09:30 AM', class: 'Sleeper' },
    { source: 'sivakasi', destination: 'madurai', date: '2026-04-25', number: 'SVI-MDU02', name: 'Sivakasi to Madurai Fast Passenger', departure: '09:00 AM', arrival: '10:45 AM', class: 'Sleeper' },
    { source: 'madurai', destination: 'chennai', date: '2026-04-22', number: 'MDU-MS03', name: 'Madurai to Chennai Express', departure: '08:00 AM', arrival: '01:30 PM', class: 'AC' },
    { source: 'chennai', destination: 'pondicherry', date: '2026-04-28', number: 'MS-PDY02', name: 'Chennai to Pondicherry Fast', departure: '10:00 AM', arrival: '12:00 PM', class: 'AC' },
  ];

  const filteredTrains = schedules.filter(
    (train) =>
      train.source.toLowerCase() === source.toLowerCase() &&
      train.destination.toLowerCase() === destination.toLowerCase() &&
      train.date === travelDate
  );

  const classBadgeStyle = (cls) => {
    const map = {
      AC: { background: '#e6f1fb', color: '#0c447c' },
      Sleeper: { background: '#eeedfe', color: '#3c3489' },
      General: { background: '#eaf3de', color: '#27500a' },
    };
    return map[cls] || { background: '#f1efe8', color: '#444441' };
  };

  const capitalize = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: '#f7f6fb', minHeight: '100vh' }}>

      {/* HEADER */}
      <header style={{
        background: 'linear-gradient(135deg, #1a0033 0%, #3b006b 50%, #5a005a 100%)',
        padding: '18px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 4px 20px rgba(90,0,90,0.4)',
        borderBottom: '3px solid #ff6ec7',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff99cc, #cc44ff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 16px rgba(255,110,199,0.5)', fontSize: '24px',
          }}>🚆</div>
          <div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: '#ff99cc', letterSpacing: '1px' }}>GoRail</div>
            <div style={{ fontSize: '12px', color: '#e0b3ff', marginTop: '-2px' }}>Your Journey, Our Priority</div>
          </div>
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '12px', padding: '10px 20px', textAlign: 'center',
        }}>
          <div style={{ fontSize: '11px', color: '#cc99ff', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '2px' }}>Live Time</div>
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#ffd700', letterSpacing: '2px' }}>{time}</div>
        </div>
      </header>

      {/* NAV BAR */}
      <nav style={{
        background: '#ffffff', display: 'flex', flexWrap: 'wrap', alignItems: 'center',
        gap: '6px', padding: '10px 24px', borderBottom: '1px solid #e8e0f0',
        boxShadow: '0 2px 12px rgba(90,0,90,0.06)',
      }}>
        {[
          { to: '/BookingForm', label: '🎫 Booking Form' },
          { to: '/bookingdetails', label: '📋 View Booking' },
          { to: '/pnrstatus', label: '🔍 PNR Status' },
          { to: '/Profile', label: '👤 Profile' },
        ].map((item) => (
          <Link key={item.to + item.label} to={item.to} style={{
            padding: '8px 16px', borderRadius: '8px', fontWeight: '600', fontSize: '13px',
            color: '#3b006b', background: '#f3eaff', textDecoration: 'none', border: '1px solid #d4b0f0', transition: 'all 0.2s',
          }}
            onMouseEnter={(e) => { e.target.style.background = '#3b006b'; e.target.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.target.style.background = '#f3eaff'; e.target.style.color = '#3b006b'; }}>
            {item.label}
          </Link>
        ))}
        {!isLoggedIn && (
          <Link to="/User" style={{
            padding: '8px 16px', borderRadius: '8px', fontWeight: '600', fontSize: '13px',
            color: '#3b006b', background: '#f3eaff', textDecoration: 'none', border: '1px solid #d4b0f0', transition: 'all 0.2s',
          }}
            onMouseEnter={(e) => { e.target.style.background = '#3b006b'; e.target.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.target.style.background = '#f3eaff'; e.target.style.color = '#3b006b'; }}>
            🔐 Login
          </Link>
        )}
        {isLoggedIn && (
          <button onClick={handleLogout} style={{
            marginLeft: 'auto', padding: '8px 18px', borderRadius: '8px', fontWeight: '600',
            fontSize: '13px', color: '#fff', background: '#d63384', border: 'none', cursor: 'pointer',
          }}
            onMouseEnter={(e) => { e.target.style.background = '#a0255e'; }}
            onMouseLeave={(e) => { e.target.style.background = '#d63384'; }}>
            🚪 Logout
          </button>
        )}
      </nav>

      {/* JOURNEY MESSAGE */}
      <div style={{
        textAlign: 'center', padding: '14px',
        background: 'linear-gradient(90deg, #f3eaff, #fff0f9, #f3eaff)',
        fontSize: '15px', fontWeight: '600', color: '#5a005a',
        letterSpacing: '0.5px', borderBottom: '1px solid #e8d0f0',
      }}>
        ✨ Have a Safe Journey! — Book your train tickets quickly and easily
      </div>

      {/* SEARCH SECTION */}
      <section style={{
        margin: '28px auto', maxWidth: '860px', background: '#ffffff',
        borderRadius: '16px', boxShadow: '0 4px 24px rgba(90,0,90,0.10)',
        border: '1px solid #e8d0f0', padding: '28px 32px',
      }}>
        <h2 style={{ margin: '0 0 20px', fontSize: '18px', fontWeight: '700', color: '#3b006b', display: 'flex', alignItems: 'center', gap: '8px' }}>
          🔎 Search Trains
        </h2>

        {source && destination && (
          <div style={{ marginBottom: '14px', padding: '10px 14px', background: '#faf5ff', borderRadius: '8px', border: '1px solid #d4b0f0', fontSize: '12px', color: '#5a005a' }}>
            <strong>Available dates for {capitalize(source)} → {capitalize(destination)}:</strong>{' '}
            {schedules
              .filter(t => t.source.toLowerCase() === source.toLowerCase() && t.destination.toLowerCase() === destination.toLowerCase())
              .map(t => t.date).filter((d, i, arr) => arr.indexOf(d) === i).sort().join(', ') || 'No trains on this route'}
          </div>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1', minWidth: '160px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' }}>From</label>
            <select value={source} onChange={(e) => { setSource(e.target.value); setShowSchedule(false); }}
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #d4b0f0', fontSize: '14px', color: '#3b006b', background: '#faf5ff', outline: 'none' }}>
              <option value="">Select Source</option>
              <option value="sivakasi">Sivakasi</option>
              <option value="madurai">Madurai</option>
              <option value="chennai">Chennai</option>
              <option value="coimbatore">Coimbatore</option>
              <option value="trichy">Trichy</option>
              <option value="tiruvarur">Tiruvarur</option>
            </select>
          </div>

          <div style={{ fontSize: '22px', color: '#cc44ff', paddingBottom: '8px', fontWeight: '700' }}>→</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1', minWidth: '160px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' }}>To</label>
            <select value={destination} onChange={(e) => { setDestination(e.target.value); setShowSchedule(false); }}
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #d4b0f0', fontSize: '14px', color: '#3b006b', background: '#faf5ff', outline: 'none' }}>
              <option value="">Select Destination</option>
              <option value="madurai">Madurai</option>
              <option value="chennai">Chennai</option>
              <option value="rajapalayam">Rajapalayam</option>
              <option value="trichy">Trichy</option>
              <option value="salem">Salem</option>
              <option value="pondicherry">Pondicherry</option>
              <option value="vijayawada">Vijayawada</option>
              <option value="tirunelveli">Tirunelveli</option>
              <option value="nagapattinam">Nagapattinam</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: '1', minWidth: '160px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</label>
            <input type="date" value={travelDate} onChange={(e) => { setTravelDate(e.target.value); setShowSchedule(false); }}
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #d4b0f0', fontSize: '14px', color: '#3b006b', background: '#faf5ff', outline: 'none' }} />
          </div>

          <button onClick={handleSearch} style={{
            padding: '10px 28px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #5a005a, #9900cc)',
            color: '#fff', fontWeight: '700', fontSize: '14px', border: 'none',
            cursor: 'pointer', minWidth: '120px', height: '42px',
            boxShadow: '0 4px 14px rgba(90,0,90,0.3)', transition: 'transform 0.15s',
          }}
            onMouseEnter={(e) => { e.target.style.transform = 'scale(1.03)'; }}
            onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}>
            Search
          </button>
        </div>
      </section>

      {/* TRAIN SCHEDULE */}
      {showSchedule && (
        <section style={{ margin: '0 auto 32px', maxWidth: '980px', padding: '0 16px' }}>
          <div style={{
            background: '#ffffff', borderRadius: '16px',
            boxShadow: '0 4px 24px rgba(90,0,90,0.10)',
            border: '1px solid #e8d0f0', overflow: 'hidden',
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b006b, #5a005a)',
              padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <h3 style={{ margin: 0, color: '#fff', fontSize: '17px', fontWeight: '700' }}>🚆 Available Trains</h3>
                <p style={{ margin: '4px 0 0', color: '#e0b3ff', fontSize: '13px' }}>
                  {capitalize(source)} → {capitalize(destination)} · {travelDate}
                </p>
              </div>
              <span style={{
                background: filteredTrains.length > 0 ? '#27a060' : '#d63333',
                color: '#fff', fontSize: '12px', fontWeight: '600', padding: '5px 14px', borderRadius: '20px',
              }}>
                {filteredTrains.length} train{filteredTrains.length !== 1 ? 's' : ''} found
              </span>
            </div>

            {filteredTrains.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ fontSize: '40px', marginBottom: '12px' }}>😕</div>
                <p style={{ color: '#c0337a', fontWeight: '600', fontSize: '15px', margin: 0 }}>No trains available for this route and date.</p>
                <p style={{ color: '#999', fontSize: '13px', marginTop: '6px' }}>Try a different date or route.</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ background: '#faf5ff' }}>
                      {['Train No', 'Train Name', 'Departure', 'Arrival', 'Class', 'Action'].map((h) => (
                        <th key={h} style={{
                          padding: '12px 16px', textAlign: 'left', color: '#5a005a',
                          fontWeight: '700', fontSize: '12px', textTransform: 'uppercase',
                          letterSpacing: '0.5px', borderBottom: '2px solid #e8d0f0'
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrains.map((train, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #f0e8fa', transition: 'background 0.15s' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#faf5ff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                        <td style={{ padding: '14px 16px', fontWeight: '600', color: '#3b006b' }}>{train.number}</td>
                        <td style={{ padding: '14px 16px', color: '#333' }}>{train.name}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ background: '#eaf3de', color: '#27500a', padding: '3px 10px', borderRadius: '6px', fontWeight: '600', fontSize: '12px' }}>
                            {train.departure}
                          </span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ background: '#e6f1fb', color: '#0c447c', padding: '3px 10px', borderRadius: '6px', fontWeight: '600', fontSize: '12px' }}>
                            {train.arrival}
                          </span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ ...classBadgeStyle(train.class), padding: '3px 10px', borderRadius: '6px', fontWeight: '600', fontSize: '12px' }}>
                            {train.class}
                          </span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <button
                            onClick={() => navigate('/BookingForm', {
                              state: {
                                source: source,
                                destination: destination,
                                date: travelDate,
                                train: train,
                              }
                            })}
                            style={{
                              padding: '7px 18px',
                              background: 'linear-gradient(135deg, #27a060, #1d7a48)',
                              color: '#fff', border: 'none', borderRadius: '7px',
                              fontWeight: '700', fontSize: '12px', cursor: 'pointer',
                              boxShadow: '0 2px 8px rgba(39,160,96,0.3)', whiteSpace: 'nowrap',
                            }}>
                            Book Now
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {/* IMAGE CAROUSEL */}
      <section style={{ width: '100%', padding: '0 0 36px' }}>
        <div style={{ position: 'relative', maxWidth: '1400px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ position: 'relative', width: '100%', height: '360px', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 10px 40px rgba(90,0,90,0.22)' }}>
            {carouselImages.map((img, index) => (
              <div key={index} style={{
                position: 'absolute', inset: 0,
                opacity: index === currentSlide ? 1 : 0,
                transform: index === currentSlide ? 'scale(1)' : 'scale(1.04)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
                zIndex: index === currentSlide ? 1 : 0,
              }}>
                <img src={img.url} alt={img.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(20,0,40,0.75) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)' }} />
              </div>
            ))}
            <div style={{ position: 'absolute', bottom: '28px', left: '36px', zIndex: 10 }}>
              <p style={{ margin: 0, color: '#ff99cc', fontWeight: '700', fontSize: '18px', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>{carouselImages[currentSlide].caption}</p>
              <p style={{ margin: '4px 0 0', color: '#e0b3ff', fontSize: '13px' }}>{carouselImages[currentSlide].sub}</p>
            </div>
            <button onClick={prevSlide} style={{
              position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', zIndex: 10,
              width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.18)',
              border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff', fontSize: '18px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)',
            }}>‹</button>
            <button onClick={nextSlide} style={{
              position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', zIndex: 10,
              width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.18)',
              border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff', fontSize: '18px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)',
            }}>›</button>
            <div style={{
              position: 'absolute', top: '14px', right: '18px', zIndex: 10,
              background: 'rgba(26,0,51,0.65)', color: '#e0b3ff', fontSize: '12px',
              fontWeight: '600', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(255,153,204,0.3)',
            }}>
              {currentSlide + 1} / {carouselImages.length}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '14px' }}>
            {carouselImages.map((_, index) => (
              <button key={index} onClick={() => goToSlide(index)} style={{
                width: index === currentSlide ? '28px' : '10px', height: '10px', borderRadius: '5px',
                background: index === currentSlide ? '#9900cc' : '#d4b0f0',
                border: 'none', cursor: 'pointer', padding: 0, transition: 'all 0.35s ease',
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: '#1a0033', color: '#cc99ff', textAlign: 'center',
        padding: '18px', fontSize: '13px', borderTop: '2px solid #5a005a',
      }}>
        © 2026 GoRail · All rights reserved · Have a safe journey 🚆
      </footer>
    </div>
  );
};

export default HomePage;