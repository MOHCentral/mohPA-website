const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://backend.mohpa.net",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
].join('; ');

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const isMarketingHost = url.hostname === 'mohpa.net' || url.hostname === 'www.mohpa.net';

  // Do not redirect previews, local development, or unrelated custom domains.
  if (isMarketingHost && (
    url.protocol !== 'https:' || url.hostname !== 'mohpa.net' || url.pathname === '/index.html'
  )) {
    url.protocol = 'https:';
    url.hostname = 'mohpa.net';
    url.port = '';
    if (url.pathname === '/index.html') url.pathname = '/';
    return Response.redirect(url.href, 308);
  }

  // Let Pages serve assets and its real static 404, never rewrite unknown paths.
  const response = await next();
  const secured = new Response(response.body, response);
  secured.headers.set('X-Content-Type-Options', 'nosniff');
  secured.headers.set('X-Frame-Options', 'DENY');
  secured.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  secured.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  secured.headers.set('Content-Security-Policy', CONTENT_SECURITY_POLICY);

  // Never include includeSubDomains on mohpa.net — legacy 2004 game clients use HTTP on subdomains.
  if (url.protocol === 'https:' && url.hostname === 'mohpa.net') {
    secured.headers.set('Strict-Transport-Security', 'max-age=31536000');
  }
  if (url.pathname.startsWith('/downloads/')) {
    secured.headers.set('Content-Disposition', 'attachment');
  }
  if (url.pathname.startsWith('/_assets/') && (response.ok || response.status === 304)) {
    // _headers does not cover Function-generated responses; retain the same policy here.
    secured.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }
  return secured;
}
