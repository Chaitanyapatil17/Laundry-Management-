import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-gray-800 border-b border-gray-700 shadow-lg mb-8">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link className="text-2xl font-bold text-blue-400" to="/">Laundry System</Link>
                <div className="space-x-4">
                    <Link className="px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded transition" to="/">Customers</Link>
                    <Link className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition" to="/orders">Orders</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;