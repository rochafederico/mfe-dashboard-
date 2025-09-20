import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './Dashboard.css';

function App() {
  return (
    <div className="dashboard">
      <Routes>
        <Route path="/*" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    revenue: 0,
    orders: 0,
    growth: 0
  });

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setStats({
        users: 1234,
        revenue: 45678,
        orders: 891,
        growth: 12.5
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="dashboard-container">
      <h2>📊 Dashboard Microfrontend</h2>
      <p>This microfrontend is running independently on port 3001</p>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>👥 Total Users</h3>
          <div className="stat-value">{stats.users.toLocaleString()}</div>
        </div>
        
        <div className="stat-card">
          <h3>💰 Revenue</h3>
          <div className="stat-value">${stats.revenue.toLocaleString()}</div>
        </div>
        
        <div className="stat-card">
          <h3>📦 Orders</h3>
          <div className="stat-value">{stats.orders.toLocaleString()}</div>
        </div>
        
        <div className="stat-card">
          <h3>📈 Growth</h3>
          <div className="stat-value">{stats.growth}%</div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="chart-placeholder">
          <h4>📊 Analytics Chart</h4>
          <div className="chart-mock">
            <div className="bar" style={{height: '60%'}}></div>
            <div className="bar" style={{height: '80%'}}></div>
            <div className="bar" style={{height: '45%'}}></div>
            <div className="bar" style={{height: '90%'}}></div>
            <div className="bar" style={{height: '70%'}}></div>
          </div>
        </div>
        
        <div className="recent-activity">
          <h4>🔔 Recent Activity</h4>
          <ul>
            <li>New user registered</li>
            <li>Order #1234 completed</li>
            <li>Payment processed</li>
            <li>System backup completed</li>
            <li>New feature deployed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
