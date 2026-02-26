import db from '../config/db.js';

const Order = {
    create: (data, callback) => {
        const sql = "INSERT INTO orders (customer_id, service_name, quantity) VALUES (?, ?, ?)";
        db.query(sql, [data.customer_id, data.service_name, data.quantity], callback);
    },
    getAll: (callback) => {
        const sql = `SELECT orders.id, orders.service_name, orders.quantity, orders.status, customers.name as customer_name 
                     FROM orders 
                     JOIN customers ON orders.customer_id = customers.id 
                     ORDER BY orders.id DESC`;
        db.query(sql, callback);
    },
    updateStatus: (id, status, callback) => {
        const sql = "UPDATE orders SET status = ? WHERE id = ?";
        db.query(sql, [status, id], callback);
    }
};

export default Order;