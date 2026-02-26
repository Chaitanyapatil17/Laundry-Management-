import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CustomerPage from './pages/CustomerPage';
import OrderPage from './pages/OrderPage';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <BrowserRouter basename="/chaitanya">
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<CustomerPage />} />
          <Route path="/orders" element={<OrderPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;