import { notFoundCopy } from './notFoundCopy';

type AssetFetcher = {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
};

type Env = {
  ASSETS: AssetFetcher;
};

const APP_ROUTES = new Set(['/', '/financeflow', '/financeflow/']);
const STATIC_ROUTES = new Set(['/favicon.svg', '/robots.txt', '/sitemap.xml']);

function withSecurityHeaders(response: Response, pathname: string): Response {
  const headers = new Headers(response.headers);
  headers.set('Content-Security-Policy', "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'");
  headers.set('Permissions-Policy', 'camera=(), geolocation=(), microphone=()');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (pathname.startsWith('/assets/')) headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function notFoundResponse(request: Request): Response {
  const italian = request.headers.get('Accept-Language')?.toLowerCase().startsWith('it') ?? false;
  const lang = italian ? 'it' : 'en';
  const copy = notFoundCopy[lang];
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${copy.title}</title><meta name="description" content="${copy.description}"></head><body><main><h1>${copy.heading}</h1><p><a href="/">${copy.back}</a></p></main></body></html>`, {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=UTF-8' },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (APP_ROUTES.has(pathname)) {
      const indexRequest = new Request(new URL('/', request.url), request);
      return withSecurityHeaders(await env.ASSETS.fetch(indexRequest), pathname);
    }

    if (pathname.startsWith('/assets/') || STATIC_ROUTES.has(pathname)) {
      return withSecurityHeaders(await env.ASSETS.fetch(request), pathname);
    }

    return withSecurityHeaders(notFoundResponse(request), pathname);
  },
};
