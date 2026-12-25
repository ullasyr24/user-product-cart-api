
const productService = require("../services/productService");
const path = require("path");

// GET all products
const getAllProducts = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "product.html"));
};

// GET product by ID
const getProductById = (req, res) => {
    const result = productService.getProductById(req.params.id);
    res.send(result);
};

// POST a new product
const addProduct = (req, res) => {
    const result = productService.addProduct();
    res.send(result);
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct
};
