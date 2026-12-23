import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setHealth(res.data))
      .catch((err) => setError(err.message || 'Failed to reach API'));
  }, []);

  return (
    <section>
      <h1>PawPlan Dashboard</h1>
      <p>Welcome to your personalized daily pet care management platform.</p>
      <div className="card">
        <h3>Backend &amp; Database Status</h3>
        {error && <p className="error">API Error: {error}</p>}
        {health ? (
          <ul>
            <li>Status: {health.status}</li>
            <li>Database: {health.database}</li>
            <li>Service: {health.service}</li>
          </ul>
        ) : (
          !error && <p>Checking server connection...</p>
        )}
      </div>
    </section>
  );
}
