import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Ticket, 
  CalendarDays, 
  LogOut, 
  LayoutDashboard, 
  Users, 
  TrendingUp, 
  Activity 
} from 'lucide-react';
import './AdminDashboard.css';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="stat-card">
    <div className={`stat-icon-wrapper ${color}`}>
      <Icon size={20} />
    </div>
    <div className="stat-content">
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{value}</h3>
    </div>
  </div>
);

const AdminCard = ({ icon: Icon, label, route, description }) => {
  const navigate = useNavigate();
  return (
    <div className="admin-action-card" onClick={() => navigate(route)}>
      <div className="action-icon">
        <Icon size={28} />
      </div>
      <div className="action-info">
        <h3>{label}</h3>
        <p>{description}</p>
      </div>
      <div className="action-arrow">→</div>
    </div>
  );
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/admin');
  };

  return (
    <div className="dashboard-wrapper">
      {/* Top Navigation Bar */}
      <nav className="dashboard-nav">
        <div className="nav-logo">
          <LayoutDashboard className="logo-icon" />
          <span>GoRail <span>Admin</span></span>
        </div>
        <button className="nav-logout" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </nav>

      <main className="dashboard-content">
        {/* Welcome Section */}
        <header className="content-header">
          <div className="header-text">
            <h1>Railway Management System</h1>
            <p>Welcome back, Administrator. Here's what's happening today.</p>
          </div>
          <div className="header-date">
            <CalendarDays size={18} />
            <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </header>

        {/* Quick Stats Grid */}
        <section className="stats-grid">
          <StatCard icon={Users} label="Active Users" value="1,284" color="blue" />
          <StatCard icon={Ticket} label="Tickets Sold" value="452" color="purple" />
          <StatCard icon={TrendingUp} label="Daily Revenue" value="₹42,000" color="green" />
          <StatCard icon={Activity} label="System Status" value="Healthy" color="orange" />
        </section>

        {/* Main Actions Container */}
        <section className="actions-section">
          <h2 className="section-title">Core Management</h2>
          <div className="actions-grid">
            <AdminCard 
              icon={Ticket} 
              label="Ticket Availability" 
              route="/manage-tickets" 
              description="Update seat counts, pricing, and booking status across routes."
            />
            <AdminCard 
              icon={CalendarDays} 
              label="Train Schedule" 
              route="/trainschedule" 
              description="Monitor arrivals, departures, and modify time tables."
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;