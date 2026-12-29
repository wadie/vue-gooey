import { expect, test } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { VueGooey } from './index'

const render = (...instances: Record<string, unknown>[]) =>
  renderToString(
    createSSRApp({ render: () => instances.map((props) => h(VueGooey, props, () => 'slot content')) }),
  )

test.each([
  [undefined, 12, '72 -36'],
  ['weak', 8, '48 -24'],
  ['medium', 12, '72 -36'],
  ['strong', 16, '96 -48'],
])('intensity %s', async (intensity, blur, alpha) => {
  const html = await render({ intensity })
  expect(html).toContain(`stdDeviation="${blur}"`)
  expect(html).toContain(`values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${alpha}"`)
})

test('composite is opt-in', async () => {
  expect(await render({})).not.toContain('<feComposite')
  expect(await render({ composite: true })).toContain('<feComposite in="SourceGraphic"')
})

test('each instance gets its own filter and references it', async () => {
  const html = await render({}, {})
  const ids = [...html.matchAll(/<filter id="([^"]+)"/g)].map((m) => m[1])
  expect(new Set(ids).size).toBe(2)
  for (const id of ids) expect(html).toContain(`url(#${id})`)
})

test('id, class and style are applied, and slot content is rendered', async () => {
  const html = await render({ id: 'menu', class: 'mt-8', style: { color: 'red' } })
  expect(html).toContain('<filter id="menu"')
  expect(html).toMatch(/<div class="mt-8" style="color:red;filter:url\(#menu\);?">/)
  expect(html).toContain('slot content')
})
