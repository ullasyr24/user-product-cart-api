// GET all users
const getAllUsers = (req, res) => {
    res.send("Fetching all users");
};

// POST a new user
const addUser = (req, res) => {
    res.send("Adding a new user");
};

// GET user by ID
const getUserById = (req, res) => {
    res.send(`Fetching user with ID: ${req.params.id}`);
};

module.exports = {
    getAllUsers,
    addUser,
    getUserById
};