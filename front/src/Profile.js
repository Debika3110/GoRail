import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, ShieldCheck, LogOut, ArrowLeft } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');

    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        if (parsedUser && parsedUser.email) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem('user');
          navigate('/User');
        }
      } catch (error) {
        console.error("❌ Error parsing user data:", error);
        localStorage.removeItem('user');
        navigate('/User');
      }
    } else {
      navigate('/User');
    }
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/User');
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="profile-card">
        {/* Header Section */}
        <div className="profile-header">
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={20} />
          </button>
          <h3>Account Settings</h3>
        </div>

        {/* Avatar Section */}
        <div className="profile-avatar-section">
          <div className="avatar-circle">
            {user.name ? user.name.charAt(0).toUpperCase() : <User size={40} />}
          </div>
          <h2 className="user-name">{user.name || "User Name"}</h2>
          <span className="status-badge">Active</span>
        </div>

        {/* Details Section */}
        <div className="profile-info-grid">
          <div className="info-item">
            <div className="info-icon">
              <Mail size={18} />
            </div>
            <div className="info-text">
              <label>Email Address</label>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">
              <ShieldCheck size={18} />
            </div>
            <div className="info-text">
              <label>Account Type</label>
              <p>Standard Member</p>
            </div>
          </div>
        </div>

        {/* Actions Section */}
        <div className="profile-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            Logout Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;