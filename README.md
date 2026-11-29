# Compare Anything

A React app for comparing data in tables (lenses, cars, RC excavators), hosted on Cloudflare Workers at https://compareanything.jcnash.com. A single Worker serves the React build as static assets and answers the `/api/*` routes from JSON data files.

## Features

- Browse lenses, cars and RC excavators
- Select multiple items to compare
- Side-by-side comparison table with all specifications
- Modern, responsive UI

## Prerequisites

- Node.js 18+ and npm

## Development

```bash
npm install          # installs Wrangler
npm run build        # installs frontend deps and builds frontend/build
npm run dev          # Worker + assets on http://localhost:8787
```

For hot reload, run `npm run dev` in one terminal and `npm start --prefix frontend` in another. The CRA dev server on port 3000 proxies `/api` to the Worker on 8787.

## Deployment

Deploys run automatically through [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) on every push to `main`. The Worker (`compareanything`) is connected to this GitHub repo with:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

To deploy manually: `npm run deploy`.

## Project Structure

```
.
├── worker/
│   ├── index.js         # Worker: /api routes, falls through to static assets
│   └── data/            # lenses.json, cars.json, excavators.json
├── frontend/            # Create React App source
├── wrangler.jsonc       # Worker + static assets config
└── package.json         # Build/dev/deploy scripts
```

## API Endpoints

- `GET /api/{lenses|cars|excavators}` - Get all items in a collection
- `GET /api/{lenses|cars|excavators}/{id}` - Get a single item by ID
