import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderPage = () => {
    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [form, setForm] = useState({ customer_id: '', service_name: '', quantity: '' });

    useEffect(() => { fetchOrders(); fetchCustomers(); }, []);

    const fetchOrders = async () => { const res = await axios.get('/chaitanya/api/orders'); setOrders(res.data); };
    const fetchCustomers = async () => { const res = await axios.get('/chaitanya/api/customers'); setCustomers(res.data); };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            axios.post('/chaitanya/api/orders', form);
            setForm({ customer_id: '', service_name: '', quantity: '' });
            fetchOrders();
        } catch (error) { alert("Error creating order"); }
    };

    const updateStatus = async (id, status) => {
        await axios.put(`/chaitanya/api/orders/${id}`, { status });
        fetchOrders();
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'Completed': return 'bg-green-900 text-green-200';
            case 'Delivered': return 'bg-blue-900 text-blue-200';
            case 'In Progress': return 'bg-yellow-900 text-yellow-200';
            default: return 'bg-gray-700 text-gray-300';
        }
    };

    return (
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
            {/* Create Order */}
            <div className="md:col-span-1">
                <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700">
                    <h4 className="text-xl font-semibold mb-4 text-white">New Order</h4>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <select className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500" value={form.customer_id} onChange={e => setForm({...form, customer_id: e.target.value})} required>
                            <option value="">Select Customer</option>
                            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                        <input className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500" placeholder="Service (e.g. Dry Clean)" value={form.service_name} onChange={e => setForm({...form, service_name: e.target.value})} required />
                        <input type="number" className="w-full p-2 bg-gray-700 text-white border border-gray-600 rounded focus:outline-none focus:border-blue-500" placeholder="Quantity" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
                        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition">Create Order</button>
                    </form>
                </div>
            </div>

            {/* Order List */}
            <div className="md:col-span-2">
                <h3 className="text-2xl font-bold mb-4 text-white">Current Orders</h3>
                <div className="overflow-x-auto bg-gray-800 rounded-lg shadow border border-gray-700">
                    <table className="w-full text-left text-gray-300">
                        <thead className="bg-gray-700 text-white uppercase text-sm">
                            <tr>
                                <th className="px-6 py-3">ID</th>
                                <th className="px-6 py-3">Customer</th>
                                <th className="px-6 py-3">Service</th>
                                <th className="px-6 py-3">Qty</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {orders.map(o => (
                                <tr key={o.id} className="hover:bg-gray-750">
                                    <td className="px-6 py-4">{o.id}</td>
                                    <td className="px-6 py-4 font-medium text-white">{o.customer_name}</td>
                                    <td className="px-6 py-4">{o.service_name}</td>
                                    <td className="px-6 py-4">{o.quantity}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(o.status)}`}>
                                            {o.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select className="bg-gray-700 border border-gray-600 text-white text-sm rounded focus:ring-blue-500 focus:border-blue-500 block p-1" value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}>
                                            <option>Received</option>
                                            <option>In Progress</option>
                                            <option>Completed</option>
                                            <option>Delivered</option>
                                        </select>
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

export default OrderPage;