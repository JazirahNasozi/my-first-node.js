const express = require('express');
const connectDB = require('./db');
const Product = require('./models/Product'); // MongoDB Product model
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory products list (optional fallback)
let products = [];

// --------------------
// Routes
// --------------------

// Default route
app.get('/', (req, res) => {
    res.send('Welcome to my backend server!');
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.get('/contact', (req, res) => {
    res.send('This is the contact page');
});

// Route Parameters
app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send('User id is: ' + userId);
});

// Query Parameters
app.get('/search', (req, res) => {
    const query = req.query.q;
    res.send('You searched for: ' + query);
});

// --------------------
// Products
// --------------------

// Get all products from MongoDB
app.get('/products', async (req, res) => {
    try {
        const dbProducts = await Product.find();
        res.json(dbProducts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a new product to MongoDB
app.post('/products', async (req, res) => {
    try {
        const { name, price } = req.body;

        // Save to MongoDB
        const product = new Product({ name, price });
        await product.save();

        // Optional: also save to in-memory list
        const newProductInMemory = {
            id: products.length + 1,
            name,
            price
        };
        products.push(newProductInMemory);

        res.status(201).json({
            message: 'Product added',
            product
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get('fetch-products', async (req, res) => {
try {
    const dbProducts = await Product.find();
    res.json(dbProducts);
}catch (error) {
    res.status(500).json({ error: error.message });
}
});

app.put('/update-product/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const updatedproduct = await Product.findByIdAndUpdate(id, req.body);
        res.json({
            message: "Your Product has been updated successfully",
            updatedproduct
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/remove-product/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedproduct = await Product.findByIdAndDelete(id);
        res.json({
            message: "Your Product has been deleted successfully",
            deletedproduct
        });
    } catch (error) {
      res.status(500).json({ error: error.message });  
    }

});

// --------------------
// Start server
// --------------------
connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log("Server is running on port " + process.env.PORT);
    });
}).catch(err => {
    console.log("Failed to connect to DB:", err);
});
    
