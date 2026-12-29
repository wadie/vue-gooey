import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'vue-gooey',
  description: 'The gooey effect for Vue 3, used for shape blobbing / metaballs',
  lang: 'en',
  head: [
    ['style', {}, '@media (prefers-reduced-motion: reduce) { .vp-doc svg, .vp-doc svg * { animation: none !important } }'],
  ],
  vite: {
    // Examples import from 'vue-gooey' like users do, but run against the local source.
    resolve: {
      alias: { 'vue-gooey': fileURLToPath(new URL('../../src/index.ts', import.meta.url)) },
    },
  },
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide' },
      { text: 'Examples', link: '/examples' },
      {
        text: 'StackBlitz',
        link: 'https://stackblitz.com/github/wadie/vue-gooey?file=demo/App.vue',
      },
    ],
    sidebar: [
      { text: 'Guide', link: '/guide' },
      { text: 'Examples', link: '/examples' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wadie/vue-gooey' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/vue-gooey' },
    ],
    search: { provider: 'local' },
    footer: { message: 'Released under the MIT License.' },
  },
})
