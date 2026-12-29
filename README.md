# vue-gooey [![npm version](https://img.shields.io/npm/v/vue-gooey.svg)](https://www.npmjs.com/package/vue-gooey) [![StackBlitz](https://img.shields.io/badge/stackblitz-online-orange.svg)](https://stackblitz.com/github/wadie/vue-gooey?file=demo/App.vue)

> The gooey effect for Vue 3, used for shape blobbing / metaballs 🧽

<p align="center">
  <img alt="Preview" src="https://raw.githubusercontent.com/wadie/ngx-gooey/main/docs/assets/preview.gif" height="260" width="260">
</p>

A Vue port of [ngx-gooey](https://github.com/wadie/ngx-gooey). No dependencies, typed, and works with server-side rendering. Requires Vue 3.5 or later.

[Documentation and examples](https://vue-gooey.netlify.app)

## Install

```bash
npm install vue-gooey
```

## Usage

```vue
<script setup lang="ts">
import { VueGooey } from 'vue-gooey'
</script>

<template>
  <VueGooey intensity="strong">
    <svg width="200" height="120">
      <circle cx="75" cy="60" r="28" fill="hotpink" />
      <circle cx="125" cy="60" r="28" fill="blueviolet" />
    </svg>
  </VueGooey>
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `intensity` | `'weak' \| 'medium' \| 'strong'` | `'medium'` | How strongly shapes blob together |
| `composite` | `boolean` | `false` | Draws the original graphic back on top, keeping inner details sharp |
| `id` | `string` | unique per instance | ID of the SVG filter |

`class`, `style`, event listeners and other attributes are passed to the wrapper element.

If you run several Vue apps on one page, give each its own [`app.config.idPrefix`](https://vuejs.org/api/application.html#app-config-idprefix) so the generated IDs don't clash.

## Tips

- Prefer SVG over HTML elements inside the component, especially for Safari and iOS.
- Leave some space around the shapes, so the effect isn't cut off.
- SVG filters can be expensive to paint, so keep the area small.

## Development

```bash
npm install
npm run dev    # demo
npm test
npm run build
npm run docs:dev
```

## Related

Inspired by [gooey-react](https://github.com/luukdv/gooey-react).

## License

MIT © [Wadie](https://github.com/wadie)
