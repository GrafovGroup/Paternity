'use strict'
document.documentElement.classList.add('js')
const menu = document.querySelector('#navigation')
const trigger = document.querySelector('[data-menu]')
function nav(show) {
  menu?.classList.toggle('open', show)
  trigger?.setAttribute('aria-expanded', String(show))
}
trigger?.addEventListener('click', () => nav(!menu.classList.contains('open')))
document.addEventListener('click', (e) => {
  if (!trigger?.contains(e.target)) nav(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu?.classList.contains('open')) {
    nav(false)
    trigger.focus()
  }
})
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.bar-right')) nav(false)
})
document.querySelector('[data-print]')?.addEventListener('click', () => window.print())

// No choice is persisted, sent, copied to the URL or added to the address bar.
const guide = document.querySelector('[data-guide]')
if (guide) {
  let active = 'start'
  const stack = []
  const screens = new Map([...guide.querySelectorAll('[data-step]')].map((el) => [el.dataset.step, el]))
  const offers = [...guide.querySelectorAll('[data-offer]')]
  let timer
  function disconnect(offer) {
    offer.querySelectorAll('[data-target]').forEach((a) => a.removeAttribute('href'))
    offer.querySelector('[data-notice]').hidden = true
    offer.querySelector('[data-region]').setAttribute('aria-expanded', 'false')
  }
  function eligible(offer) {
    return (
      active === 'home' &&
      stack.at(-1) === 'personal' &&
      stack.length === 2 &&
      Number(offer.dataset.expiry) > Date.now()
    )
  }
  function refresh() {
    clearTimeout(timer)
    let next = Infinity
    for (const el of offers) {
      if (!eligible(el)) {
        disconnect(el)
        el.hidden = true
        continue
      }
      el.hidden = false
      next = Math.min(next, Number(el.dataset.expiry))
    }
    const area = guide.querySelector('[data-area]')
    if (area) area.hidden = next === Infinity
    if (Number.isFinite(next))
      timer = setTimeout(refresh, Math.min(3600000, Math.max(0, next - Date.now())))
  }
  function display(key, focus = true) {
    if (!screens.has(key)) return
    offers.forEach(disconnect)
    active = key
    for (const [id, el] of screens) el.hidden = id !== key
    refresh()
    if (focus) screens.get(key).querySelector('h2').focus()
  }
  function restart(focus = false) {
    stack.length = 0
    display('start', focus)
  }
  guide.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b || !screens.get(active).contains(b)) return
    if (b.dataset.next) {
      stack.push(active)
      display(b.dataset.next)
    } else if (b.hasAttribute('data-prev')) display(stack.pop() || 'start')
    else if (b.hasAttribute('data-reset')) restart(true)
    else {
      const o = b.closest('[data-offer]')
      if (!o) return
      const opening = b.hasAttribute('data-region') && o.querySelector('[data-notice]').hidden
      offers.forEach(disconnect)
      if (opening && eligible(o)) {
        o.querySelector('[data-notice]').hidden = false
        b.setAttribute('aria-expanded', 'true')
        o.querySelectorAll('[data-target]').forEach((a) => (a.href = a.dataset.target))
      } else o.querySelector('[data-region]').focus()
      refresh()
    }
  })
  function guard(e) {
    const a = e.target.closest('[data-target]')
    if (
      a &&
      (!eligible(a.closest('[data-offer]')) ||
        a.closest('[data-notice]').hidden ||
        a.getAttribute('href') !== a.dataset.target)
    ) {
      e.preventDefault()
      refresh()
    }
  }
  for (const kind of ['click', 'auxclick', 'contextmenu', 'pointerdown'])
    guide.addEventListener(kind, guard, true)
  document.addEventListener('visibilitychange', refresh)
  window.addEventListener('pagehide', () => restart())
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) restart()
    else refresh()
  })
  document.querySelector('[data-fallback]').hidden = true
  guide.hidden = false
  restart()
}
