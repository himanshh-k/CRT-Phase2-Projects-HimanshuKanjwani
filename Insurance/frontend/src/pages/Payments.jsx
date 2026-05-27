import React, { useEffect, useState } from 'react';
import { fetchPayments, processPayment } from '../services/api';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({ policyId: '', amount: '' });
  const [message, setMessage] = useState('');

  const load = () => fetchPayments().then(setPayments);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await processPayment(form);
      setMessage("Payment processed successfully.");
      setForm({ policyId: '', amount: '' });
      load();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Payments</h2>
      {message && <div style={{padding: '1rem', background: 'var(--success-color)', color: '#000', borderRadius: '8px', marginBottom: '1rem'}}>{message}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Process Payment</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <input type="number" placeholder="Policy ID" value={form.policyId} onChange={e => setForm({...form, policyId: e.target.value})} required />
            <input type="number" placeholder="Payment Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} required />
            <button type="submit" className="btn-primary">Process</button>
          </form>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Payment History</h3>
          <table style={{ width: '100%', textAlign: 'left', marginTop: '1rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                <th style={{ padding: '0.5rem' }}>ID</th>
                <th style={{ padding: '0.5rem' }}>Policy ID</th>
                <th style={{ padding: '0.5rem' }}>Amount</th>
                <th style={{ padding: '0.5rem' }}>Date</th>
                <th style={{ padding: '0.5rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <td style={{ padding: '0.5rem' }}>{p.id}</td>
                  <td style={{ padding: '0.5rem' }}>{p.policyId}</td>
                  <td style={{ padding: '0.5rem' }}>${p.amount}</td>
                  <td style={{ padding: '0.5rem' }}>{new Date(p.paymentDate).toLocaleString()}</td>
                  <td style={{ padding: '0.5rem' }}>
                    <span style={{color: 'var(--success-color)'}}>{p.status}</span>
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

export default Payments;
