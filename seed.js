const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');
const products = require('./products.json'); // fake data

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');

    await Product.deleteMany();
    await Product.insertMany(products);

    console.log('Data inserted successfully ✅');
    process.exit();
  })
  .catch(err => console.error(err));
