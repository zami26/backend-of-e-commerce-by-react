const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  categorySlug: {
    type: String,
    required: true,
    index: true
  },

  seller: {
    type: String,
    required: true
  },

  price: Number,
  stock: Number,
  ratings: Number,
  ratingsCount: Number,
  img: String,
  shipping: Number
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
