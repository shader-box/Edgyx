import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {ActivityInputError, extractActivityAnswers, SUPPORTED_TYPES} from './activity-answers.mjs';

export function createAnswerServer({maxBodyBytes = 8 * 1024 * 1024} = {}) {
  const server = http.createServer(async (request, response) => {
    const send = (status, body, type = 'application/json') => {
      response.writeHead(status, {
        'Content-Type':type + '; charset=utf-8',
        'Cache-Control':'no-store',
        'X-Content-Type-Options':'nosniff',
        'X-Frame-Options':'DENY',
        'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'",
      });
      response.end(type === 'application/json' ? JSON.stringify(body) : body);
    };
    const port = server.address()?.port;
    const allowedHosts = new Set(['127.0.0.1:' + port, 'localhost:' + port]);
    if (!allowedHosts.has(request.headers.host) ||
        (request.headers.origin && request.headers.origin !== 'http://' + request.headers.host) ||
        request.headers['sec-fetch-site'] === 'cross-site') {
      return send(403, {error:true, message:'Local requests only.'});
    }
    const url = new URL(request.url, 'http://' + request.headers.host);
    try {
      if (request.method === 'GET' && url.pathname === '/health') {
        return send(200, {status:'ok', source:'activity-validation', supportedTypes:SUPPORTED_TYPES});
      }
      if (request.method === 'GET' && ['/', '/app.js'].includes(url.pathname)) {
        const name = url.pathname === '/' ? 'index.html' : 'app.js';
        return send(200, await readFile(new URL(name, import.meta.url), 'utf8'), name === 'index.html' ? 'text/html' : 'application/javascript');
      }
      if (url.pathname !== '/api/answers/learnosity') return send(404, {error:true, message:'Unknown route.'});
      if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST');
        return send(405, {error:true, message:'Send this endpoint a POST request.'});
      }
      if (request.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        return send(415, {error:true, message:'Send the activity response as application/json.'});
      }
      const length = Number(request.headers['content-length']);
      if (Number.isFinite(length) && length > maxBodyBytes) return send(413, {error:true, message:'Activity response is too large.'});
      const chunks = [];
      let size = 0;
      for await (const chunk of request) {
        size += chunk.length;
        if (size > maxBodyBytes) return send(413, {error:true, message:'Activity response is too large.'});
        chunks.push(chunk);
      }
      const body = Buffer.concat(chunks).toString('utf8').replace(/^\uFEFF/, '');
      return send(200, extractActivityAnswers(body));
    } catch (error) {
      if (error instanceof ActivityInputError) return send(400, {error:true, message:error.message});
      console.error('Local answer request failed:', error.name);
      return send(500, {error:true, message:'Could not process this response.'});
    }
  });
  server.requestTimeout = 15000;
  server.headersTimeout = 10000;
  return server;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.ANSWER_SERVER_PORT || 4180);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('ANSWER_SERVER_PORT must be an integer between 1 and 65535.');
    process.exitCode = 1;
  } else {
    const server = createAnswerServer();
    server.on('error', error => {
      console.error(error.code === 'EADDRINUSE' ? 'Port ' + port + ' is already in use.' : 'Could not start the local answer server: ' + error.message);
      process.exitCode = 1;
    });
    server.listen(port, '127.0.0.1', () => console.log('Activity answer reader: http://127.0.0.1:' + port));
  }
}
