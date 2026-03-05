import React from 'react';
import Sidebar from './Sidebar';


const Reports = () => {
  return (
    <div className="val-dashboard-container">
      <Sidebar />
      <main className="val-main-content">
        <header className="val-header">
          <div className="header-title">
            <div className="system-status">SYSTEM ONLINE // SECURE CONNECTION</div>
            <h1>REPORTS // MISSION LOGS</h1>
          </div>
        </header>
        <div className="val-chart-box">
          <div className="box-header"><h3>// RECENT AFTER-ACTION REPORTS</h3></div>
          <div className="val-list-placeholder">
            <div className="val-stat-card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>[2024-03-05] OP_BIND_DEFENSE.PDF</span>
              <span style={{ color: 'var(--val-red)' }}>DOWNLOAD</span>
            </div>
            <div className="val-stat-card" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>[2024-03-04] AGENT_PERFORMANCE.XLSX</span>
              <span style={{ color: 'var(--val-red)' }}>DOWNLOAD</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;