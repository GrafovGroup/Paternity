// Local comparison only. No review files or framing exceptions go in the release.
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { headers, serve } from '../../src/preview.mjs'

const policy = {
  ...headers,
  'Content-Security-Policy': headers['Content-Security-Policy'].replace(
    "frame-ancestors 'none'",
    "frame-ancestors 'self'",
  ),
}
const port = Number(process.env.PORT || 4388)
createServer((req, res) => {
  const match = /^\/wordmarks\/((?:[A-I]|[J-N](?:-mixed)?)(?:-reverse)?\.svg)?$/.exec(req.url.split('?')[0])
  if (!match) return serve(req, res, policy)
  const file = match[1] || 'index.html'
  res.writeHead(200, {
    'Cache-Control': 'no-store',
    'Content-Type': file.endsWith('.svg') ? 'image/svg+xml' : 'text/html; charset=utf-8',
  })
  res.end(readFileSync(new URL(file, import.meta.url)))
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + '/wordmarks/'))
