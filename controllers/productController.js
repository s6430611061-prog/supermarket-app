const Product = require("../models/productModel");
const fs = require("fs");

exports.index = (req, res) => {
    Product.getAllProducts((err, results) => {
        res.render("index", { products: results });
    });
};

exports.showCreate = (req, res) => {
    res.render("create");
};

exports.create = (req, res) => {

    const data = {
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        image: req.file ? req.file.filename : null
    };

    Product.createProduct(data, () => {
        res.redirect("/");
    });
};

exports.showEdit = (req, res) => {

    Product.getProductById(req.params.id, (err, results) => {
        res.render("edit", { product: results[0] });
    });
};

exports.update = (req, res) => {

    Product.getProductById(req.params.id, (err, results) => {

        const oldImage = results[0].image;

        let newImage = oldImage;

        if (req.file) {

            newImage = req.file.filename;

            fs.unlinkSync(`public/uploads/${oldImage}`);
        }

        const data = {
            name: req.body.name,
            category: req.body.category,
            price: req.body.price,
            stock: req.body.stock,
            image: newImage
        };

        Product.updateProduct(req.params.id, data, () => {
            res.redirect("/");
        });
    });
};

exports.delete = (req, res) => {

    Product.getProductById(req.params.id, (err, results) => {

        const image = results[0].image;

        fs.unlinkSync(`public/uploads/${image}`);

        Product.deleteProduct(req.params.id, () => {
            res.redirect("/");
        });
    });
};