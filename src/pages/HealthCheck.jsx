// src/pages/HealthCheck.jsx
import React, { useEffect, useState } from 'react';
import Loader from '../component/Loader';
import axios from 'axios';

const HealthCheck = () => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHealth = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3333'}/healthz`);
        setHealth(res.data);
      } catch (err) {
        console.error(err);
        setError('Unable to fetch health status.');
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="alert alert-danger text-center mt-5">
        <h4>{error}</h4>
      </div>
    );

  return (
    <div>
      <h2>System Health Check</h2>

      <div className="card mt-3">
        <div className="card-body">
          <p><strong>API Status:</strong> {health.ok ? 'Healthy ✅' : 'Unhealthy ❌'}</p>
          {health.version && <p><strong>Version:</strong> {health.version}</p>}
          {health.uptime && <p><strong>Uptime:</strong> {health.uptime}</p>}
        </div>
      </div>

      {/* Optional: Add more detailed cards for DB, server, etc. */}
    </div>
  );
};

export default HealthCheck;
