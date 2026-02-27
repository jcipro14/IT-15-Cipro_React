import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  
  const stats = [
    { label: 'Total Revenue', value: '$45,231.89', change: '+20.1%', trend: 'up' },
    { label: 'Subscriptions', value: '+2,350', change: '+180.1%', trend: 'up' },
    { label: 'Sales', value: '+12,234', change: '+19%', trend: 'up' },
    { label: 'Active Now', value: '573', change: '+201', trend: 'up' },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="val-dashboard-container">
      {/* Tactical Sidebar */}
      <aside className="val-sidebar">
        <div className="sidebar-top">
          <div className="sidebar-logo">
            <div className="logo-icon">V</div>
            <span>RADIANITE CORP</span>
          </div>
          <nav className="sidebar-nav">
            <a href="#" className="nav-item active"><span className="nav-decor"></span> Overview</a>
            <a href="#" className="nav-item"><span className="nav-decor"></span> Analytics</a>
            <a href="#" className="nav-item"><span className="nav-decor"></span> Reports</a>
            <a href="#" className="nav-item"><span className="nav-decor"></span> Settings</a>
          </nav>
        </div>
        
        <div className="sidebar-bottom">
          <button className="val-btn val-btn-outline" onClick={handleLogout}>
            LOGOUT <span className="btn-decor"></span>
          </button>
        </div>
      </aside>

      {/* Main Intel Area */}
      <main className="val-main-content">
        <header className="val-header">
          <div className="header-title">
            <div className="system-status">SYSTEM ONLINE // SECURE CONNECTION</div>
            <h1>COMBAT REPORT // DASHBOARD</h1>
            <p>Welcome back, AGENT JAYSON. Here is your current tactical overview.</p>
          </div>
          <div className="val-user-profile">
            <div className="notifications">
              <span className="ping-dot"></span>
              ALERTS
            </div>
            <div className="user-info">
              <span>JAYSON CIPRO</span>
              <small>RADIANT // ADMIN</small>
            </div>
            <div className="val-avatar">JC</div>
          </div>
        </header>

        {/* Tactical Stats Grid */}
        <section className="val-stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="val-stat-card">
              <div className="card-corner-cut"></div>
              <div className="stat-header">
                <span className="stat-label">[{stat.label}]</span>
              </div>
              <h3 className="stat-value">{stat.value}</h3>
              <div className="stat-footer">
                <span className="stat-change">{stat.change}</span>
                <span className="stat-period">VS PREV. MATCH</span>
              </div>
            </div>
          ))}
        </section>

        {/* Visualizers */}
        <section className="val-dashboard-grid">
          <div className="val-chart-box main-chart">
            <div className="box-header">
              <h3>// RECENT ACTIVITY</h3>
              <button className="val-link-btn">VIEW ALL</button>
            </div>
            <div className="val-chart-placeholder">
              <div className="grid-overlay"></div>
              <p>NO DATA FEED DETECTED...</p>
            </div>
          </div>
          <div className="val-chart-box secondary-box">
             <div className="box-header">
              <h3>// TOP PERFORMANCE</h3>
            </div>
            <div className="val-list-placeholder">
              <div className="val-skeleton"></div>
              <div className="val-skeleton"></div>
              <div className="val-skeleton"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;