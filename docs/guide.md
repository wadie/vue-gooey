# Guide

## Installation

Requires Vue 3.5 or later.

```bash
npm install vue-gooey
```

## Usage

Wrap the shapes you want to blob together in `<VueGooey>`. The effect shows when shapes get close to each other, so move them around. Plain CSS keyframes are enough:

<script setup lang="ts">
import DottedLoader from './examples/DottedLoader.vue'
</script>

<DottedLoader />

<<< ./examples/DottedLoader.vue

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `intensity` | `'weak' \| 'medium' \| 'strong'` | `'medium'` | How strongly shapes blob together. Higher means they start merging from further apart. |
| `composite` | `boolean` | `false` | Draws the original graphic back on top, so text, icons and sharp corners stay intact while the edges still blob. |
| `id` | `string` | unique per instance | ID of the SVG filter. |

`class`, `style`, event listeners and other attributes are passed to the wrapper element.

## Several apps on one page

Filter IDs are unique within one Vue app. If you mount several apps on the same page, give each its own [`idPrefix`](https://vuejs.org/api/application.html#app-config-idprefix):

```ts
const app = createApp(App)
app.config.idPrefix = 'menu'
```

## Performance

SVG filters can be expensive to paint, so keep the area as small as possible.

## Browser support

Safari and iOS have a few bugs around SVG filters. If something looks off:

- Use an SVG instead of HTML elements inside the component.
- Put the shapes in a `<g>`.
- Leave enough space on all sides inside the SVG.
- Animate all elements, not just some, to reduce artifacts.
