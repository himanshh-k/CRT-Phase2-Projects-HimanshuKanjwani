import React, { useEffect, useState } from 'react';
import { fetchCustomers, fetchPolicies, fetchClaims } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ customers: 0, policies: 0, claims: 0 });

  useEffect(() => {
    Promise.all([fetchCustomers(), fetchPolicies(), fetchClaims()]).then(([c, p, cl]) => {
      setStats({
        customers: c.length,
        policies: p.filter(x => x.status === 'ACTIVE' || x.status === 'APPROVED').length,
        claims: cl.filter(x => x.status === 'SUBMITTED').length
      });
    });
  }, []);

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="glass-card">
          <h3 className="text-secondary">Total Customers</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{stats.customers}</p>
        </div>
        <div className="glass-card">
          <h3 className="text-secondary">Active Policies</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--success-color)' }}>{stats.policies}</p>
        </div>
        <div className="glass-card">
          <h3 className="text-secondary">Pending Claims</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--warning-color)' }}>{stats.claims}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
