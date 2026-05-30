import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Train, 
  MapPin, 
  Clock, 
  Timer, 
  Edit3, 
  Save, 
  X, 
  ArrowLeft,
  Info
} from 'lucide-react';
import './TrainSchedule.css';

function App() {
  const [trainData, setTrainData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editForm, setEditForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const data = [
      {
        name: "Sivakasi to Madurai Passenger",
        source: "Sivakasi Junction (SVI)",
        destination: "Madurai Junction (MDU)",
        startTime: "06:30",
        departureTime: "06:30",
        arrivalTime: "08:00",
        duration: "1h 30m",
        schedule: "Daily passenger service connecting towns in Tamil Nadu."
      },
      {
        name: "Madurai to Chennai Local",
        source: "Madurai Junction (MDU)",
        destination: "Chennai Egmore (MS)",
        startTime: "05:30",
        departureTime: "05:30",
        arrivalTime: "11:30",
        duration: "6h 00m",
        schedule: "Fast express option for major city travel."
      },
      // ... (Keep your other data points here)
    ];
    setTrainData(data);
  }, []);

  const handleSave = (index) => {
    const updated = [...trainData];
    updated[index] = { ...editForm };
    setTrainData(updated);
    setEditIndex(null);
  };

  return (
    <div className="train-page-wrapper">
      <div className="train-container">
        {/* Header Section */}
        <header className="train-header">
          <div className="header-titles">
            <h1><Train className="title-icon" /> Train Schedule</h1>
            <p>Manage and monitor real-time railway data</p>
          </div>
          <button className="back-admin-btn" onClick={() => navigate('/admindashboard')}>
            <ArrowLeft size={18} /> Dashboard
          </button>
        </header>

        {/* Grid Layout */}
        <div className="train-grid">
          {trainData.map((train, index) => (
            <div className={`train-card ${editIndex === index ? 'editing' : ''}`} key={index}>
              {editIndex === index ? (
                <div className="edit-mode-form">
                  <div className="form-group">
                    <label>Train Name</label>
                    <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Source</label>
                      <input value={editForm.source} onChange={(e) => setEditForm({ ...editForm, source: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Destination</label>
                      <input value={editForm.destination} onChange={(e) => setEditForm({ ...editForm, destination: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Start</label>
                      <input value={editForm.startTime} onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Duration</label>
                      <input value={editForm.duration} onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })} />
                    </div>
                  </div>
                  <div className="edit-actions">
                    <button className="save-btn" onClick={() => handleSave(index)}><Save size={16}/> Save</button>
                    <button className="cancel-btn" onClick={() => setEditIndex(null)}><X size={16}/> Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="card-top">
                    <div className="train-type-badge">Express</div>
                    <button className="edit-icon-btn" onClick={() => { setEditIndex(index); setEditForm(train); }}>
                      <Edit3 size={16} />
                    </button>
                  </div>
                  
                  <h3 className="train-name">{train.name}</h3>
                  
                  <div className="route-visual">
                    <div className="route-point">
                      <MapPin size={14} />
                      <span>{train.source.split('(')[0]}</span>
                    </div>
                    <div className="route-line"></div>
                    <div className="route-point">
                      <MapPin size={14} />
                      <span>{train.destination.split('(')[0]}</span>
                    </div>
                  </div>

                  <div className="time-info-grid">
                    <div className="time-item">
                      <Clock size={14} />
                      <div>
                        <label>Departure</label>
                        <p>{train.departureTime}</p>
                      </div>
                    </div>
                    <div className="time-item">
                      <Timer size={14} />
                      <div>
                        <label>Duration</label>
                        <p>{train.duration}</p>
                      </div>
                    </div>
                  </div>

                  {train.schedule && (
                    <div className="schedule-box">
                      <Info size={14} />
                      <p>{train.schedule.substring(0, 60)}...</p>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;