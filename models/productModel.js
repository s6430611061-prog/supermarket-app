const db = require("./db");

exports.getAllProducts = (callback) => {
    db.query("SELECT * FROM products", callback);
};

exports.getProductById = (id, callback) => {
    db.query("SELECT * FROM products WHERE id = ?", [id], callback);
};

exports.createProduct = (data, callback) => {
    db.query("INSERT INTO products SET ?", data, callback);
};

exports.updateProduct = (id, data, callback) => {
    db.query("UPDATE products SET ? WHERE id = ?", [data, id], callback);
};

exports.deleteProduct = (id, callback) => {
    db.query("DELETE FROM products WHERE id = ?", [id], callback);
};