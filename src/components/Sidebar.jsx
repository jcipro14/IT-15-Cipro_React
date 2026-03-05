import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate('/');
  };

  // Helper to apply the 'active' class based on the current URL
  const getActiveClass = (path) => location.pathname === path ? 'active' : '';

  return (
    <aside className="val-sidebar">
      <div className="sidebar-top">
        <div className="sidebar-logo">
          <div className="logo-icon">V</div>
          <span>RADIANITE CORP</span>
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/dashboard" className={`nav-item ${getActiveClass('./components/dashboard')}`}>
            <span className="nav-decor"></span> Overview
          </Link>
          <Link to="/analytics" className={`nav-item ${getActiveClass('/analytics')}`}>
            <span className="nav-decor"></span> Analytics
          </Link>
          <Link to="/reports" className={`nav-item ${getActiveClass('/reports')}`}>
            <span className="nav-decor"></span> Reports
          </Link>
          <Link to="/settings" className={`nav-item ${getActiveClass('/settings')}`}>
            <span className="nav-decor"></span> Settings
          </Link>
        </nav>
      </div>
      
      <div className="sidebar-bottom">
        <button className="val-btn val-btn-outline" onClick={handleLogout}>
          LOGOUT <span className="btn-decor"></span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;