import React from 'react';
import Sidebar from '../Sidebar';


const Settings = () => {
  return (
    <div className="val-dashboard-container">
      <Sidebar />
      <main className="val-main-content">
        <header className="val-header">
          <div className="header-title">
            <div className="system-status">SYSTEM ONLINE // SECURE CONNECTION</div>
            <h1>SETTINGS // CONFIGURATION</h1>
          </div>
        </header>
        <section className="val-chart-box">
          <div className="box-header"><h3>// INTERFACE PREFERENCES</h3></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--val-border)', paddingBottom: '0.5rem' }}>
              <span>HUD BRIGHTNESS</span><span style={{ color: 'var(--val-red)' }}>85%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--val-border)', paddingBottom: '0.5rem' }}>
              <span>TACTICAL OVERLAY</span><span style={{ color: 'var(--val-green)' }}>ENABLED</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Settings;