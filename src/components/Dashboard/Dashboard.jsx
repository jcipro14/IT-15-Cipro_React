import React from 'react';
import Sidebar from '../Sidebar.jsx'; // Import the connection logic
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: '$45,231.89', change: '+20.1%' },
    { label: 'Subscriptions', value: '+2,350', change: '+180.1%' },
    { label: 'Sales', value: '+12,234', change: '+19%' },
    { label: 'Active Now', value: '573', change: '+201' },
  ];

  return (
    <div className="val-dashboard-container">
      <Sidebar /> {/* This connects this page to the sidebar navigation */}

      <main className="val-main-content">
        <header className="val-header">
          <div className="header-title">
            <div className="system-status">SYSTEM ONLINE // SECURE CONNECTION</div>
            <h1>COMBAT REPORT // DASHBOARD</h1>
          </div>
        </header>

        <section className="val-stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="val-stat-card">
              <div className="card-corner-cut"></div>
              <span className="stat-label">[{stat.label}]</span>
              <h3 className="stat-value">{stat.value}</h3>
              <div className="stat-footer">
                <span className="stat-change">{stat.change}</span>
                <span className="stat-period">VS PREV. MATCH</span>
              </div>
            </div>
          ))}
        </section>

        {/* Your activity visualizers go here */}
      </main>
    </div>
  );
};

export default Dashboard;