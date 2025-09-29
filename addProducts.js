// addProducts.js
const mongoose = require('mongoose');
const Product = require('./Modules/Product'); // Correct path to Product.js
require('dotenv').config();

// List of 10 products to add
const productsToAdd = [
  { name: "Laptop", price: 1200 },
  { name: "Smartphone", price: 800 },
  { name: "Headphones", price: 150 },
  { name: "Keyboard", price: 70 },
  { name: "Mouse", price: 50 },
  { name: "Monitor", price: 300 },
  { name: "Printer", price: 200 },
  { name: "Webcam", price: 90 },
  { name: "External Hard Drive", price: 150 },
  { name: "USB Flash Drive", price: 20 }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB");

    for (const p of productsToAdd) {
      const product = new Product(p);
      await product.save();
      console.log("Product added:", product.name);
    }

    console.log("All products added successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
// --------------------