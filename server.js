
const express = require('express');
const path = require('path');

const app = express();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect routes
app.use('/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/cart', cartRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
