import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerPage = () => {
    const [customers, setCustomers] = useState([]);
    const [form, setForm] = useState({ name: '', phone: '', address: '' });
    const [message, setMessage] = useState('');

    useEffect(() => { fetchCustomers(); }, []);

    const fetchCustomers = async () => {
        try { const res = await axios.get('/chaitanya/api/customers'); setCustomers(res.data); }
        catch (err) { console.error(err); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/chaitanya/api/customers', form);
            setMessage('Customer Added Successfully!');
            setForm({ name: '', phone: '', address: '' });
            fetchCustomers();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) { setMessage('Error adding customer'); }
    };

    return (
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
            {/* LEFT: Add Customer Form */}
            <div className="md:col-span-1">
                <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
                    <h4 className="text-xl font-semibold mb-4 text-white">Add Customer</h4>
                    {message && <div className="bg-green-900 text-green-200 p-2 rounded mb-4 text-sm">{message}</div>}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                        <input className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                        <textarea className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500" placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition">Save Customer</button>
                    </form>
                </div>
            </div>

            {/* RIGHT: Customer List */}
            <div className="md:col-span-2">
                <h3 className="text-2xl font-bold mb-4 text-white">Customer List</h3>
                <div className="space-y-3">
                    {customers.map(c => (
                        <div key={c.id} className="bg-gray-800 p-4 rounded-lg shadow border border-gray-700 flex justify-between items-center">
                            <div>
                                <div className="font-bold text-lg text-white">{c.name}</div>
                                <div className="text-gray-400 text-sm">{c.phone}</div>
                            </div>
                            <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded text-sm">{c.address}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CustomerPage;