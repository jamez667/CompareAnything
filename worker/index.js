import lenses from './data/lenses.json';
import cars from './data/cars.json';
import excavators from './data/excavators.json';

const collections = { lenses, cars, excavators };

const notFoundLabels = { lenses: 'Lens', cars: 'Car', excavators: 'Excavator' };

function json(body, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'public, max-age=300' },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return json({ error: 'Method not allowed' }, 405);
    }

    const match = url.pathname.match(/^\/api\/([^/]+)(?:\/([^/]+))?\/?$/);
    const items = match && Object.hasOwn(collections, match[1]) && collections[match[1]];
    if (!items) {
      return json({ error: 'Not found' }, 404);
    }

    const id = match[2];
    if (!id) {
      return json(items);
    }

    const item = items.find((i) => i.id === decodeURIComponent(id));
    return item ? json(item) : json({ error: `${notFoundLabels[match[1]]} not found` }, 404);
  },
};
