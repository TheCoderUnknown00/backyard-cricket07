import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { pipeline } from 'node:stream/promises';

export async function serveGameZip(path, allowedOrigins) {
  const { size: sizeBytes } = await stat(path);
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  const archive = { id: 'cricket07-lite-v1', sizeBytes, sha256: hash.digest('hex') };
  const server = createServer((request, response) => {
    const origin = request.headers.origin;
    if (request.method !== 'GET' || request.url !== '/game.zip' || !allowedOrigins.includes(origin) ||
        request.headers.authorization || request.headers.cookie) {
      response.writeHead(403).end();
      return;
    }
    response.writeHead(200, { 'Access-Control-Allow-Origin': origin, 'Content-Type': 'application/zip', 'Content-Length': sizeBytes });
    void pipeline(createReadStream(path), response).catch(() => response.destroy());
  });
  await once(server.listen(0, '127.0.0.1'), 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, signerResponse: { downloadUrl: origin + '/game.zip', archive },
    close: () => new Promise(resolve => server.close(resolve)) };
}
