import { createServer } from 'node:http'
import { join, extname } from 'node:path'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const base = fileURLToPath(new URL('../dist/', import.meta.url))
const mime = {
  '.js': 'text/javascript; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
}
export const headers = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cache-Control': 'no-store',
}
export function lookup(raw, languages = '') {
  const pathname = raw.split('?')[0]
  if (pathname === '/' || pathname === '/index.html') {
    const french = /^\s*fr(?:-[a-z0-9]+)*(?:[;,\s]|$)/i.test(languages)
    return { status: 302, location: french ? '/fr/' : '/en/' }
  }
  if (/^\/(?!\/)[a-zA-Z0-9_.\/-]*$/.test(pathname) && !pathname.includes('..')) {
    const file = join(base, pathname.endsWith('/') ? pathname + 'index.html' : pathname)
    if (existsSync(file)) {
      if (statSync(file).isDirectory()) return { status: 308, location: pathname + '/' }
      if (mime[extname(file)]) return { status: pathname === '/404.html' ? 404 : 200, file }
    }
  }
  return { status: 404, file: join(base, '404.html') }
}
export function serve(req, res, policy = headers) {
  const { status, file, location } = lookup(req.url, req.headers?.['accept-language'])
  if (location) {
    res.writeHead(status, {
      ...policy,
      ...(status === 302 ? { Vary: 'Accept-Language' } : {}),
      Location: location,
    })
    res.end()
    return
  }
  res.writeHead(status, { ...policy, 'Content-Type': mime[extname(file)] })
  res.end(req.method === 'HEAD' ? undefined : readFileSync(file))
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4321)
  createServer(serve).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/'))
}
