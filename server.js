// server.js — minimal static file server for Render
// Serves the single-page TRHGN site (index.html + any assets in this folder).
// All actual app logic (Firestore reads/writes, auth, storage uploads) happens
// client-side in the browser against Firebase — this server's only job is to
// hand out the static files over HTTP.

const express = require('express');
const path = require('path');

const app = express();

// Render requires binding to the PORT env var (defaults to 10000 if unset),
// and to host 0.0.0.0 so the service is reachable from outside the container.
const PORT = process.env.PORT || 10000;
const HOST = '0.0.0.0';

// Serve everything in this directory as static assets (index.html, css, js, images, etc.)
app.use(express.static(path.join(__dirname), {
    extensions: ['html'],
}));

// Fallback: any route that isn't a static file goes to index.html.
// This keeps things working even if links are typed directly (e.g. /admin)
// since this is a single-file Alpine.js app that handles its own routing
// client-side via currentPage, not via the URL path.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
    console.log(`TRHGN site running at http://${HOST}:${PORT}`);
});