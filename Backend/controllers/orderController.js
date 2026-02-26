import Order from '../models/orderModel.js';

export const createOrder = (req, res) => {
    const { customer_id, service_name, quantity } = req.body;
    if (!quantity || quantity <= 0) return res.status(400).json({ error: "Quantity must be > 0" });

    Order.create({ customer_id, service_name, quantity }, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Order created!" });
    });
};

export const getOrders = (req, res) => {
    Order.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

export const updateOrderStatus = (req, res) => {
    const { status } = req.body;
    Order.updateStatus(req.params.id, status, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Status updated" });
    });
};