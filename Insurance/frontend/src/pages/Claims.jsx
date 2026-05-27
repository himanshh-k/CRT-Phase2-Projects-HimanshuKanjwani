import React, { useEffect, useState } from 'react';
import { fetchClaims, createClaim, verifyClaim } from '../services/api';

const Claims = () => {
  const [claims, setClaims] = useState([]);
  const [form, setForm] = useState({ policyId: '', claimAmount: '', description: '' });
  const [message, setMessage] = useState('');

  const load = () => fetchClaims().then(setClaims);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createClaim(form);
    setForm({ policyId: '', claimAmount: '', description: '' });
    load();
  };

  const handleVerify = async (id) => {
    try {
      const msg = await verifyClaim(id);
      setMessage(msg);
      load();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Claims</h2>
      {message && <div style={{padding: '1rem', background: 'var(--success-color)', color: '#000', borderRadius: '8px', marginBottom: '1rem'}}>{message}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Submit New Claim</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <input type="number" placeholder="Policy ID" value={form.policyId} onChange={e => setForm({...form, policyId: e.target.value})} required />
            <input type="number" placeholder="Claim Amount" value={form.claimAmount} onChange={e => setForm({...form, claimAmount: e.target.value})} required />
            <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required rows="3" />
            <button type="submit" className="btn-primary">Submit Claim</button>
          </form>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Claim List</h3>
          <table style={{ width: '100%', textAlign: 'left', marginTop: '1rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                <th style={{ padding: '0.5rem' }}>ID</th>
                <th style={{ padding: '0.5rem' }}>Policy ID</th>
                <th style={{ padding: '0.5rem' }}>Amount</th>
                <th style={{ padding: '0.5rem' }}>Description</th>
                <th style={{ padding: '0.5rem' }}>Status</th>
                <th style={{ padding: '0.5rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {claims.map(c => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <td style={{ padding: '0.5rem' }}>{c.id}</td>
                  <td style={{ padding: '0.5rem' }}>{c.policyId}</td>
                  <td style={{ padding: '0.5rem' }}>${c.claimAmount}</td>
                  <td style={{ padding: '0.5rem' }}>{c.description}</td>
                  <td style={{ padding: '0.5rem' }}>
                    <span style={{color: c.status === 'VERIFIED' ? 'var(--success-color)' : 'var(--warning-color)'}}>{c.status}</span>
                  </td>
                  <td style={{ padding: '0.5rem' }}>
                    {c.status === 'SUBMITTED' && (
                      <button onClick={() => handleVerify(c.id)} className="btn-primary" style={{padding: '0.25rem 0.75rem', fontSize: '0.85rem'}}>Verify</button>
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

export default Claims;
