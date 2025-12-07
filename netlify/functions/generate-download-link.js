exports.handler = async function(event, context) {
  try {
    const body = JSON.parse(event.body || '{}');
    const product = body.product;
    if(!product) return { statusCode: 400, body: JSON.stringify({ error: 'product required' }) };

    const DOWNLOAD_BASE = process.env.DOWNLOAD_BASE_URL || 'https://your-site.netlify.app/downloads';
    const token = Math.random().toString(36).slice(2,12);
    const url = `${DOWNLOAD_BASE}/${product}.zip?token=${token}&expires=${Date.now()+24*3600*1000}`;

    return { statusCode: 200, body: JSON.stringify({ url }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
