const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  product: Object,
  variant: Object,
  quantity: Number,
  total: Number,
  customer: {
    fullName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zip: String,
  },
  paymentStatus: String,
  orderId: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);