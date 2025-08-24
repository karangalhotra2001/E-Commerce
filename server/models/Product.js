const mongoose = require('mongoose');

const VariantSchema = new mongoose.Schema({
  color: String,
  size: String,
  inventory: Number
});

const ProductSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  imageUrl: String,
  variants: [VariantSchema]
});

module.exports = mongoose.model('Product', ProductSchema);