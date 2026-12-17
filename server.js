// server.js — minimal HTTP API for ncharacter
//
// Serves GET /api/characters, returning the contents of
// data/characters.json as a JSON response with HTTP status 200.
//
// Uses only Node.js built-in modules (http, fs, path): no npm
// dependencies and no database. Start the server with:
//
//   node server.js
//
// The listening port can be overridden via the PORT environment
// variable (defaults to 3000).

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Load the character records once at startup. The data lives in a
// plain JSON file so it can be edited without touching server code.
const CHARACTERS_PATH = path.join(__dirname, 'data', 'characters.json');
let characters = [];
try {
  characters = JSON.parse(fs.readFileSync(CHARACTERS_PATH, 'utf8'));
} catch (err) {
  console.error('Could not load data/characters.json:', err.message);
}

// Helper: serialize a payload as JSON and send it with a status code.
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  // Strip any query string so /api/characters?x=1 still matches.
  const pathname = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && pathname === '/api/characters') {
    // Core endpoint: the full character list as a JSON array.
    return sendJson(res, 200, characters);
  }

  // Anything else is outside this minimal API.
  return sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`ncharacter API listening on http://localhost:${PORT}`);
});
