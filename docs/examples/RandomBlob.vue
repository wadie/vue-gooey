<script setup lang="ts">
import { VueGooey } from 'vue-gooey'

const blobs = [
  { r: 42, fill: 'lightseagreen', duration: '12s', x: '-12.5%', y: '-12.5%' },
  { r: 36, fill: 'mediumaquamarine', duration: '9s', x: '-12.5%', y: '12.5%' },
  { r: 30, fill: 'palegreen', duration: '6s', x: '12.5%', y: '-12.5%' },
  { r: 24, fill: 'mediumspringgreen', duration: '3s', x: '-12.5%', y: '-12.5%' },
]
</script>

<template>
  <VueGooey intensity="strong">
    <svg width="256" height="256" role="img" aria-label="Morphing green blob">
      <g>
        <circle
          v-for="{ r, fill, duration, x, y } in blobs"
          :key="r"
          class="blob"
          cx="50%"
          cy="50%"
          :r="r"
          :fill="fill"
          :style="{ '--x': x, '--y': y, animationDuration: duration }"
        />
      </g>
    </svg>
  </VueGooey>
</template>

<style scoped>
.blob {
  transform-origin: 50%;
  animation: blob ease-in-out -3s infinite alternate;
}

@keyframes blob {
  to {
    transform: rotate(-360deg) translate(var(--x), var(--y));
  }
}
</style>
