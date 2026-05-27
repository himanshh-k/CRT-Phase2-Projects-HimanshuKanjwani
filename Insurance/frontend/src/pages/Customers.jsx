import React, { useEffect, useState } from 'react';
import { fetchCustomers, createCustomer } from '../services/api';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phoneNumber: '' });

  const load = () => fetchCustomers().then(setCustomers);
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCustomer(form);
    setForm({ name: '', email: '', phoneNumber: '' });
    load();
  };

  return (
    <div>
      <h2>Customers</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Add New Customer</h3>
          <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
            <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            <input type="text" placeholder="Phone" value={form.phoneNumber} onChange={e => setForm({...form, phoneNumber: e.target.value})} required />
            <button type="submit" className="btn-primary">Create Customer</button>
          </form>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3>Customer List</h3>
          <table style={{ width: '100%', textAlign: 'left', marginTop: '1rem', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                <th style={{ padding: '0.5rem' }}>ID</th>
                <th style={{ padding: '0.5rem' }}>Name</th>
                <th style={{ padding: '0.5rem' }}>Email</th>
                <th style={{ padding: '0.5rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <td style={{ padding: '0.5rem' }}>{c.id}</td>
                  <td style={{ padding: '0.5rem' }}>{c.name}</td>
                  <td style={{ padding: '0.5rem' }}>{c.email}</td>
                  <td style={{ padding: '0.5rem' }}><span style={{color: 'var(--success-color)'}}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;
