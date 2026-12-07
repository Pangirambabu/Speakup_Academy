import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(root, 'frontend', 'dist');
const port = Number(process.env.PORT) || 10000;

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

async function findFile(urlPath) {
  const pathname = decodeURIComponent(urlPath.split('?')[0]);
  const requested = path.resolve(distDir, `.${pathname}`);

  if (!requested.startsWith(distDir)) return null;
  try {
    const info = await stat(requested);
    if (info.isFile()) return requested;
  } catch {}

  try {
    const index = path.join(requested, 'index.html');
    await stat(index);
    return index;
  } catch {}

  return null;
}

const server = http.createServer(async (request, response) => {
  try {
    const file = (await findFile(request.url || '/')) || path.join(distDir, 'index.html');
    const body = await readFile(file);
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': path.extname(file) ? 'public, max-age=3600' : 'no-cache',
    });
    response.end(body);
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Unable to serve the application.');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`SpeakUp Academy is listening on port ${port}`);
});
