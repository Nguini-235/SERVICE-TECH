const Stripe = require('stripe');
const stripe = new Stripe(process.env.STRIPE_SECRET);
const db = require('../config/db');

async function createCheckout(req, res){
  try {
    const { priceId, quantity=1, type='payment' } = req.body;
    const session = await stripe.checkout.sessions.create({
      mode: type === 'subscription' ? 'subscription' : 'payment',
      line_items: [{ price: priceId, quantity }],
      success_url: process.env.CLIENT_SUCCESS_URL || 'http://localhost:5173',
      cancel_url: process.env.CLIENT_CANCEL_URL || 'http://localhost:5173',
      payment_method_types: ['card'],
    });
    res.json({ url: session.url });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'stripe error' });
  }
}

module.exports = { createCheckout };
