const stripe = require('stripe')(process.env.STRIPE_SECRET);

exports.handler = async function(event, context) {
  try {
    const body = JSON.parse(event.body || '{}');
    const priceId = body.priceId;
    const domain = process.env.DOMAIN || 'https://your-site.netlify.app';

    if(!priceId) return { statusCode:400, body: JSON.stringify({ error: 'priceId required' }) };

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: domain + '/public/success.html?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: domain + '/public/cancel.html'
    });

    return { statusCode: 200, body: JSON.stringify({ url: session.url }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
