const stripe = require('stripe')(process.env.STRIPE_SECRET);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

exports.handler = async function(event, context) {
  const sig = event.headers['stripe-signature'] || event.headers['Stripe-Signature'] || '';
  let eventBody = event.body;

  try {
    let stripeEvent;
    if (endpointSecret) {
      stripeEvent = stripe.webhooks.constructEvent(eventBody, sig, endpointSecret);
    } else {
      stripeEvent = JSON.parse(eventBody);
    }

    if (stripeEvent.type === 'checkout.session.completed') {
      const session = stripeEvent.data.object;
      console.log('Checkout completed for session:', session.id);
      // TODO: implement delivery logic: call generate-download-link and email customer
    }

    return { statusCode: 200, body: JSON.stringify({ received: true }) };
  } catch (err) {
    console.error('Webhook error:', err.message);
    return { statusCode: 400, body: `Webhook error: ${err.message}` };
  }
};
