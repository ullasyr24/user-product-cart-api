
// GET all products
const getAllProducts = (req, res) => {
    res.send("Fetching all products");
};

// POST a new product
const addProduct = (req, res) => {
    res.send("Adding a new product");
};

// GET product by ID
const getProductById = (req, res) => {
    res.send(`Fetching product with ID: ${req.params.id}`);
};

module.exports = {
    getAllProducts,
    addProduct,
    getProductById
};
