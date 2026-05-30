import React, { useState, useEffect } from 'react';
import './User.css';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, UserPlus, LogIn, TrainFront } from 'lucide-react';

const User = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formData.password.length < 8) {
      setMessage('❌ Password must be 8+ characters.');
      setIsLoading(false);
      return;
    }

    const endpoint = isLogin ? '/api/login' : '/api/register';

    try {
      const response = await fetch(`http://localhost:5008${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
  setMessage(`✅ ${isLogin ? 'Login' : 'Registration'} successful!`);

  // ✅ STORE TOKEN (IMPORTANT FIX)
  localStorage.setItem("token", "user_logged_in");

  // Optional: store user info
  localStorage.setItem('user', JSON.stringify(data.user));

  if (isLogin) {
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  }
}else {
        setMessage(`❌ ${data.error || 'Something went wrong.'}`);
      }
    } catch (err) {
      setMessage('❌ Server connection failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Branding Section */}
        <div className="auth-side-branding">
          <div className="branding-content">
            <TrainFront size={48} className="float-icon" />
            <h1>GoRail</h1>
            <p>Your premium gateway to seamless travel.</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="auth-form-container">
          <div className="auth-header">
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p>{isLogin ? 'Enter your credentials to login' : 'Join us today for a better experience'}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="input-field">
              <Mail className="field-icon" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-field">
              <Lock className="field-icon" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <div 
                className="password-toggle" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
              {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
            </button>

            <div className="auth-footer">
              <p onClick={() => { setIsLogin(!isLogin); setMessage(''); }}>
                {isLogin
                  ? "Don't have an account? Register"
                  : 'Already have an account? Login'}
              </p>
            </div>

            {message && (
              <div className={`status-msg ${message.includes('❌') ? 'error' : 'success'}`}>
                {message}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default User;