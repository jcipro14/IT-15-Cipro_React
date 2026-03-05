import React from 'react';
import Sidebar from '../Sidebar';


const Analytics = () => {
  return (
    <div className="val-dashboard-container">
      <Sidebar />
      <main className="val-main-content">
        <header className="val-header">
          <div className="header-title">
            <div className="system-status">SYSTEM ONLINE // SECURE CONNECTION</div>
            <h1>ANALYTICS // PERFORMANCE HUB</h1>
            <p>Deep dive into mission metrics and agent efficiency.</p>
          </div>
        </header>

        <section className="val-dashboard-grid">
          <div className="val-chart-box main-chart">
            <div className="box-header">
              <h3>// RADIANITE CONSUMPTION TRENDS</h3>
            </div>
            <div className="val-chart-placeholder" style={{ height: '350px' }}>
              <div className="grid-overlay"></div>
              <p>LOADING LIVE DATA STREAM...</p>
            </div>
          </div>
          
          <div className="val-chart-box secondary-box">
            <div className="box-header">
              <h3>// AGENT UPTIME</h3>
            </div>
            <div className="val-list-placeholder">
              {/* Using skeletons to represent a list of stats */}
              <div className="val-skeleton" style={{ height: '40px' }}></div>
              <div className="val-skeleton" style={{ height: '40px' }}></div>
              <div className="val-skeleton" style={{ height: '40px' }}></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Analytics;