const express = require('express');

const app = express();

const PORT = 5000;

app.get('/', (request, response) => {
    response.send('Welcome to my backend server!');
});

// Http methods: GET, POST, PUT, DELETE, PATCH
app.get('/about', (req, res) =>{
    res.send('This is the about page.');
});

app.get('/contact', (req, res) =>{
    res.send('This is the contact page');
});

//Route Parameters
app.get('/users/:id', (req, res) => {
    // Accessing route parameters
    const userId = req.params.id;
    res.send('User id is: ' + userId);
});

// Query Parameters
app.get('/search', (req, res) => {
    // Accessing query parameters
    const query = req.query.q;
    res.send('You searched for: ' + query);
});

//JSON Response
app.get('/products', (req, res) => {
    const products = [
        { id: 1, name: 'Product 1', price: 100 },
        { id: 2, name: 'Product 2', price: 200 },
        { id: 3, name: 'Product 3', price: 300 },
    ];
    res.json(products);
});

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);    
})