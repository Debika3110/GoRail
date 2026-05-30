import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Mail, Lock, ArrowRight, Settings } from 'lucide-react';
import './admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const endpoint = isLogin ? '/api/admin/login' : '/api/admin/register';
  
    try {
      const response = await fetch(`http://localhost:5008${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
  
      const data = await response.json();
  
      if (response.ok) {
  setMessage(`✅ Success! Redirecting...`);

  // ✅ IMPORTANT FIX
  localStorage.setItem("adminToken", "admin_logged_in");

  // Optional
  localStorage.setItem('admin', JSON.stringify(data.admin));

  if (isLogin) {
    setTimeout(() => {
      navigate('/admindashboard');
    }, 1000);
  }
}else {
        setMessage(`❌ ${data.error}`);
      }
    } catch (err) {
      setMessage('❌ Connection to secure server failed.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="admin-viewport">
      {/* Dynamic Background Elements */}
      <div className="bg-glow"></div>
      <div className="bg-grid"></div>

      <div className="admin-glass-card">
        <div className="admin-card-header">
          <div className="admin-icon-wrapper">
            <ShieldCheck size={32} className="shield-icon" />
          </div>
          <h2>Admin <span>Portal</span></h2>
          <p>{isLogin ? 'Authorization Required' : 'Establish New Admin Credentials'}</p>
        </div>

        <form className="admin-form-modern" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-row animate-slide">
              <User className="input-icon" size={18} />
              <input
                type="text"
                name="username"
                placeholder="Admin Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          )}
          
          {!isLogin && (
            <div className="input-row animate-slide">
              <Mail className="input-icon" size={18} />
              <input
                type="email"
                name="email"
                placeholder="System Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="input-row">
            <Lock className="input-icon" size={18} />
            <input
              type="password"
              name="password"
              placeholder="Security Key"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="admin-submit-btn" disabled={isLoading}>
            <span>{isLoading ? 'Verifying...' : isLogin ? 'Access System' : 'Create Admin'}</span>
            <ArrowRight size={18} />
          </button>

          <div className="admin-footer">
            <p onClick={() => { setIsLogin(!isLogin); setMessage(''); }}>
              {isLogin ? "Need new credentials? Register" : "Existing admin? Secure Login"}
            </p>
          </div>

          {message && (
            <div className={`admin-msg ${message.includes('❌') ? 'err' : 'ok'}`}>
              {message}
            </div>
          )}
        </form>

        <div className="system-status">
          <Settings size={14} className="spin" />
          <span>System v2.0.4 Online</span>
        </div>
      </div>
    </div>
  );
};

export default Admin;