const path = require('path');
const productService = require('../services/productService');
// GET all products
const getAllProducts = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'view', 'product.html'));
};

// GET product by ID
const getProductById = (req, res) => {
    const result = productService.getProductById(req.params.id);
    res.send(result);
};

// POST a new product
const addProduct = (req, res) => {
    const data = req.body;

    console.log(data);

    res.json({
        value: data.productName
    });
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct
};