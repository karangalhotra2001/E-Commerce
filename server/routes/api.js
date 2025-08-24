const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');

// GET product
router.get('/product', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products); // Send array, not just one
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// POST checkout
router.post('/checkout', async (req, res) => {
  const { product, variant, quantity, ...customer } = req.body;

  const total = product.price * quantity;
  const orderId = uuidv4();
  const status = simulateTransaction();

  const order = new Order({
    product,
    variant,
    quantity,
    total,
    customer,
    paymentStatus: status,
    orderId
  });

  await order.save();

  if (status === 'approved') {
    await sendEmail(customer.email, 'approved', order);
    res.json({ message: 'Order placed', orderId });
  } else {
    await sendEmail(customer.email, 'declined', order);
    res.status(400).json({ message: 'Transaction failed' });
  }
});

// GET order
router.get('/order/:id', async (req, res) => {
  const order = await Order.findOne({ orderId: req.params.id });
  if (!order) return res.status(404).send('Order not found');
  res.json(order);
});

// Simulate payment
function simulateTransaction() {
  const outcomes = ['approved', 'declined', 'gateway_error'];
  return outcomes[Math.floor(Math.random() * outcomes.length)];
}

// Mailtrap setup
const transporter = nodemailer.createTransport({
  host: 'sandbox.smtp.mailtrap.io',
  port: 587,
  auth: {
    user: 'MAILTRAP_USERNAME', // Replace with your Mailtrap credentials
    pass: 'MAILTRAP_PASSWORD'
  }
});

// Email templates
async function sendEmail(to, type, order) {
  let subject, html;

  if (type === 'approved') {
    subject = 'Order Confirmed';
    html = `<h3>Thanks for your purchase!</h3><p>Order ID: ${order.orderId}</p>`;
  } else {
    subject = 'Transaction Failed';
    html = `<h3>Your order was not successful.</h3><p>Please try again.</p>`;
  }

  await transporter.sendMail({
    from: '"Shop" <no-reply@shop.com>',
    to,
    subject,
    html
  });
}

module.exports = router;