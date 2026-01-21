const express = require('express');
const router = express.Router();

const {
  getAllProducts,
  getProductsByCategory,
  getProductById,
  createProduct
} = require('../controllers/productController');


router.get('/', getAllProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/:id', getProductById);

router.post('/', createProduct);

module.exports = router;
