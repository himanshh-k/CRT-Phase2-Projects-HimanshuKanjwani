const API_URL = 'http://localhost:8080';

export const fetchCustomers = async () => {
    const res = await fetch(`${API_URL}/customer-service/api/customers`);
    if (!res.ok) return [];
    return res.json();
};

export const createCustomer = async (data) => {
    const res = await fetch(`${API_URL}/customer-service/api/customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
};

export const fetchPolicies = async () => {
    const res = await fetch(`${API_URL}/policy-service/api/policies`);
    if (!res.ok) return [];
    return res.json();
};

export const createPolicy = async (data) => {
    const res = await fetch(`${API_URL}/policy-service/api/policies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
};

export const approvePolicy = async (id) => {
    const res = await fetch(`${API_URL}/policy-service/api/policies/${id}/approve`, { method: 'POST' });
    if (!res.ok) throw new Error(await res.text());
    return res.text();
};

export const fetchClaims = async () => {
    const res = await fetch(`${API_URL}/claim-service/api/claims`);
    if (!res.ok) return [];
    return res.json();
};

export const createClaim = async (data) => {
    const res = await fetch(`${API_URL}/claim-service/api/claims`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
};

export const verifyClaim = async (id) => {
    const res = await fetch(`${API_URL}/claim-service/api/claims/${id}/verify`, { method: 'POST' });
    if (!res.ok) throw new Error(await res.text());
    return res.text();
};

export const fetchPayments = async () => {
    const res = await fetch(`${API_URL}/payment-service/api/payments`);
    if (!res.ok) return [];
    return res.json();
};

export const processPayment = async (data) => {
    const res = await fetch(`${API_URL}/payment-service/api/payments/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
};
