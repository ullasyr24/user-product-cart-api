const express = require("express");
const router = express.Router();

const {
    getCartForUser,
    addProductToCart
} = require("../controllers/cartController");

// GET cart for a user
router.get("/:userId", getCartForUser);

// POST a product to user's cart
router.post("/:userId", addProductToCart);

module.exports = router;