const Product = require('../models/Product');

const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/'/g, '')     
    .replace(/\s+/g, '-')   
    .trim();
};


// GET all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET products by category
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params; 

    const products = await Product.find();

    const filteredProducts = products.filter(
      product => slugify(product.category) === category
    );

    res.json(filteredProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single product by ID
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findOne({ id }); 

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ADD new product
exports.createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};