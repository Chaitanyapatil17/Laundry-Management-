import db from '../config/db.js';
const Customer = {
    create: (data, callback) => {
        const sql = "INSERT INTO customers (name, phone, address,image, email) VALUES (?, ?, ?,?.?)";
        db.query(sql, [data.name, data.phone, data.address,data.image || null], callback);
        //ALTER TABLE customers ADD COLUMN image VARCHAR(255);
    },
    getAll: (callback) => {
        const sql = "SELECT * FROM customers ORDER BY id DESC";
        db.query(sql, callback);
    },
}

export default Customer;