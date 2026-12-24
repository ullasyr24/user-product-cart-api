// GET cart for a user
const getCartForUser = (req, res) => {
    res.send(`Fetching cart for user with ID: ${req.params.userId}`);
};

// POST a product to user's cart
const addProductToCart = (req, res) => {
    res.send(`Adding product to cart for user with ID: ${req.params.userId}`);
};

module.exports = {
    getCartForUser,
    addProductToCart
};