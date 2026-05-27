import React, { useEffect, useState } from 'react';
import { fetchPolicies, createPolicy, approvePolicy } from '../services/api';

const Policies = () => {
  const [policies, setPolicies] = useState([]);
  const [form, setForm] = useState({ customerId: '', policyType: 'HEALTH', premiumAmount: '' });
  const [message, setMessage] = useState('');

  const load = () => fetchPolicies().then(setPolicies);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createPolicy(form);
    setForm({ customerId: '', policyType: 'HEALTH', premiumAmount: '' });
    load();
  };

  const handleApprove = async (id) => {
    try {
      const msg = await approvePolicy(id);
      setMessage(msg);
      load();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Policies</h2>
      {message && <div style={{padding: '1rem', background: 'var(--success-color)', color: '#000', borderRadius: '8px', marginBottom: '1rem'}}>{message}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Issue New Policy</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <input type="number" placeholder="Customer ID" value={form.customerId} onChange={e => setForm({...form, customerId: e.target.value})} required />
            <select value={form.policyType} onChange={e => setForm({...form, policyType: e.target.value})}>
              <option value="HEALTH">Health Insurance</option>
              <option value="AUTO">Auto Insurance</option>
              <option value="LIFE">Life Insurance</option>
            </select>
            <input type="number" placeholder="Premium Amount" value={form.premiumAmount} onChange={e => setForm({...form, premiumAmount: e.target.value})} required />
            <button type="submit" className="btn-primary">Create Policy</button>
          </form>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Policy List</h3>
          <table style={{ width: '100%', textAlign: 'left', marginTop: '1rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                <th style={{ padding: '0.5rem' }}>ID</th>
                <th style={{ padding: '0.5rem' }}>Cust ID</th>
                <th style={{ padding: '0.5rem' }}>Type</th>
                <th style={{ padding: '0.5rem' }}>Premium</th>
                <th style={{ padding: '0.5rem' }}>Status</th>
                <th style={{ padding: '0.5rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {policies.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <td style={{ padding: '0.5rem' }}>{p.id}</td>
                  <td style={{ padding: '0.5rem' }}>{p.customerId}</td>
                  <td style={{ padding: '0.5rem' }}>{p.policyType}</td>
                  <td style={{ padding: '0.5rem' }}>${p.premiumAmount}</td>
                  <td style={{ padding: '0.5rem' }}>
                    <span style={{color: p.status === 'APPROVED' ? 'var(--success-color)' : 'var(--warning-color)'}}>{p.status}</span>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    {p.status === 'PENDING' && (
                      <button onClick={() => handleApprove(p.id)} className="btn-primary" style={{padding: '0.25rem 0.75rem', fontSize: '0.85rem'}}>Approve</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Policies;
