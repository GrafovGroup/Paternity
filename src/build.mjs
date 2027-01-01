import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { routes, locales, origin, url } from './routes.mjs'
import { content } from './content.mjs'
import { missingPage, render } from './layout.mjs'
import { pages } from './pages.mjs'
import { resolve, defaults, publicOffers } from './release.ts'
const root = fileURLToPath(new URL('../', import.meta.url))
export function build(config = defaults, dir = path.join(root, 'dist')) {
  const cfg = resolve(config)
  const preview = cfg.mode === 'preview'
  if (!preview && path.resolve(dir) === path.resolve(root, 'dist'))
    throw Error('Keep public releases separate from the preview')
  const temp = fs.mkdtempSync(path.join(path.dirname(dir), '.build-'))
  const write = (file, data) => {
    const full = path.join(temp, file)
    fs.mkdirSync(path.dirname(full), { recursive: true })
    fs.writeFileSync(full, data)
  }
  try {
    const addresses = []
    write('404.html', missingPage())
    if (!preview) write('.htaccess', fs.readFileSync(path.join(root, 'src/apache.conf')))
    for (const locale of locales) {
      const c = content(locale)
      const localPages = pages(c, cfg, publicOffers(cfg, locale))
      for (const key of Object.keys(routes)) {
        const address = url(key, locale)
        addresses.push(address)
        const html = render(key, locale, localPages, c, cfg)
        write(address + 'index.html', html)
        // Static hosts without language routing still open a usable English home.
        if (address === '/en/') write('index.html', html)
      }
    }
    write(
      'robots.txt',
      preview
        ? 'User-agent: *\nDisallow: /\n'
        : 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
    )
    if (!preview)
      write(
        'sitemap.xml',
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          addresses.map((addr) => '<url><loc>' + origin + addr + '</loc></url>').join('\n') +
          '\n</urlset>\n',
      )
    const assets = path.join(root, 'assets')
    for (const file of fs.readdirSync(assets)) {
      if (
        !/^[\w.-]+\.(?:webp|woff|svg|png|js|css|txt)$/.test(file) ||
        !fs.lstatSync(path.join(assets, file)).isFile()
      )
        throw Error('Unexpected asset ' + file)
      write('assets/' + file, fs.readFileSync(path.join(assets, file)))
    }
    if (fs.existsSync(dir)) {
      if (
        fs.lstatSync(dir).isSymbolicLink() ||
        !fs.existsSync(path.join(dir, 'index.html')) ||
        !fs.readFileSync(path.join(dir, 'index.html'), 'utf8').includes('Paternity.ca')
      )
        throw Error('Unrecognized output directory')
      fs.rmSync(dir, { recursive: true })
    }
    fs.chmodSync(temp, 0o755)
    fs.renameSync(temp, dir)
    return addresses
  } finally {
    fs.rmSync(temp, { recursive: true, force: true })
  }
}
export function releaseConfig(raw) {
  const cfg = JSON.parse(raw)
  if (!['information', 'partner'].includes(cfg?.mode))
    throw Error('Expected an approved release configuration')
  if (
    /(?:\.invalid|\.test|\.localhost|\.example|[.@/]example\.(?:org|net|com))(?=[\/":\s]|$)|TEST-RECORD|Test reviewer/i.test(
      JSON.stringify(cfg),
    )
  )
    throw Error('Test data is not allowed in a release')
  return cfg
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  if (args.length && !(args.length === 2 && args[0] === '--release'))
    throw Error('Use npm run build or npm run release -- /path/to/reviewed.json')
  const cfg = args.length ? releaseConfig(fs.readFileSync(args[1], 'utf8')) : defaults
  const output = path.join(root, args.length ? 'release' : 'dist')
  const urls = build(cfg, output)
  const manifest = fs
    .readdirSync(output, { recursive: true })
    .filter((x) => fs.statSync(path.join(output, x)).isFile())
    .sort()
  if (!args.length) fs.writeFileSync(path.join(root, 'docs', 'manifest.txt'), manifest.join('\n') + '\n')
  console.log(
    cfg.mode +
      ': ' +
      urls.length +
      ' canonical routes plus root fallback and 404, ' +
      manifest.length +
      ' files',
  )
}
