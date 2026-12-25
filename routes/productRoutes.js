
const express = require('express');
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    addProduct
} = require('../controllers/productController');

// GET all products
router.get('/', getAllProducts);

// POST a new product
router.post('/', addProduct);

// GET product by ID
router.get('/:id', getProductById);

module.exports = router;
