# KrishiRakshak (PWA)
Static app + 2 Netlify Functions (/api/ai, /api/sync).

## Deploy
Connected to Netlify: every push to `main` deploys automatically (no build command, publish dir ".").
The AI chatbot and crop scanner run through Netlify AI Gateway, so no API key is needed.

Open the https://<yoursite>.netlify.app link on a phone > menu > Add to Home screen.
Offline: app shell, inventory, profile work; AI and sync need internet.
