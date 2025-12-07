They Krave For Me Radio — Complete Upgraded Project
=================================================

What's included:
- Full static site with god-tier FX, floating Live365 player, header mini-player
- Pages/sections: Home, DJs, Artist Spotlight, Mixtapes Store, Merch, Services, News, Artist Submission form
- Store wired to your Stripe Price IDs (client redirects & Netlify function for secure Checkout Sessions)
- Netlify functions: create-checkout-session, stripe-webhook, generate-download-link
- Theme selector, FX presets, and Final-Boss visual effects (neon, starfield, particles, hologram, shockwave)
- Assets/placeholder images in /assets (replace with your real logos and artwork)

Deployment notes:
1. Install dependencies: `npm install`
2. Local dev: `npm run dev`
3. Build: `npm run build`
4. Deploy to Netlify: connect repo, set build command `npm run build` and publish folder `dist`.
5. Set environment variables in Netlify site settings:
   - STRIPE_SECRET (sk_test_... or sk_live_...)
   - STRIPE_WEBHOOK_SECRET (whsec_...)
   - DOMAIN (https://your-site.netlify.app or your custom domain)
   - DOWNLOAD_BASE_URL (optional; where mixtape files are hosted)
6. Configure Stripe Webhook to point to:
   - https://<YOUR_NETLIFY_SITE>/.netlify/functions/stripe-webhook (use Test mode for testing)
7. Replace placeholder assets in /assets.

Security:
- Do NOT commit STRIPE_SECRET or STRIPE_WEBHOOK_SECRET to GitHub.
- Use Netlify environment variables for secrets.

Contact:
If you want me to push this to a GitHub repo or further customize pages, say: "Push to GitHub".
