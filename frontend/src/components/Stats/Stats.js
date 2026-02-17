import React, { useState, useEffect, useCallback } from 'react';
import { getStats } from '../../api';
import './Stats.css';

function Stats({ refreshTrigger }) {
  const [stats, setStats] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      const response = await getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [refreshTrigger, fetchStats]);

  if (!stats) return <div>Loading stats...</div>;

  return (
    <div className="stats-container">
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tickets</h3>
          <p className="stat-value">{stats.total_tickets}</p>
        </div>
        <div className="stat-card">
          <h3>Open Tickets</h3>
          <p className="stat-value">{stats.open_tickets}</p>
        </div>
        <div className="stat-card">
          <h3>Avg Per Day</h3>
          <p className="stat-value">{stats.avg_tickets_per_day}</p>
        </div>
      </div>
      <div className="breakdown">
        <div className="breakdown-section">
          <h3>Priority Breakdown</h3>
          <ul>
            {Object.entries(stats.priority_breakdown).map(([key, value]) => (
              <li key={key}>{key}: {value}</li>
            ))}
          </ul>
        </div>
        <div className="breakdown-section">
          <h3>Category Breakdown</h3>
          <ul>
            {Object.entries(stats.category_breakdown).map(([key, value]) => (
              <li key={key}>{key}: {value}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Stats;
