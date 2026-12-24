const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    addUser,
    getUserById
} = require("../controllers/userController");

// GET all users
router.get("/", getAllUsers);

// POST a new user
router.post("/", addUser);

// GET user by ID
router.get("/:id", getUserById);

module.exports = router;