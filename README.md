# CurlGuard Monitor

A browser-based uptime dashboard. Add a URL and CurlGuard checks it every 15 seconds, charts the latency and shows the results in a terminal-style log.

## Features

- Up/down status and latency for each monitor, with a chart of the last 20 checks
- A panel listing the services that are currently down
- An execution log of the last 50 checks
- Optional AI-written incident reports for services that are down, using Gemini

## Run with Docker

```bash
docker build -t curlguard-monitor .
docker run --rm -p 8080:8080 curlguard-monitor
```

Open http://localhost:8080.

## Run locally

Requires Node.js 22 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:5173. Use `npm run build` to create a production build in `dist/`.

## AI incident reports (optional)

Create `.env.local` with your Gemini API key, then restart the dev server:

```
GEMINI_API_KEY=your-key
```

**Keep this for local use.** The key is built into the JavaScript, so anyone who can open the site can read it. The Docker build ignores `.env` files, so images don't contain a key and AI reports are turned off in them.

## Limitations

- Checks run in the browser with `fetch` in `no-cors` mode, so the HTTP status can't be read. **UP** means the server answered, even if it answered with an error page.
- Monitoring stops when the tab is closed, and monitors aren't saved after a reload.
- The "Uptime (24h)" figure on each card is a placeholder, not a measurement.

## Tech stack

React, TypeScript, Vite, Tailwind CSS and Recharts, served by nginx in Docker.
