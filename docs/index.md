---
layout: home
hero:
  name: vue-gooey
  text: The gooey effect for Vue 3
  tagline: Shape blobbing / metaballs in one tiny component.
  actions:
    - theme: brand
      text: Get started
      link: /guide
    - theme: alt
      text: Examples
      link: /examples
features:
  - title: Tiny
    details: One component, no dependencies, under 1 kB gzipped.
  - title: Typed
    details: Written in TypeScript, with typed props.
  - title: SSR-friendly
    details: Filter IDs are unique per instance and match between server and client.
---

<script setup lang="ts">
import RotatingLoader from './examples/RotatingLoader.vue'
</script>

<div style="display: grid; place-items: center; margin-top: 2rem">
  <RotatingLoader />
</div>
