<script setup lang="ts">
import { ref } from 'vue'
import { VueGooey, type GooeyIntensity } from '../src'

const levels: GooeyIntensity[] = ['weak', 'medium', 'strong']
const intensity = ref<GooeyIntensity>('strong')
const composite = ref(false)
</script>

<template>
  <h1>vue-gooey demo</h1>

  <fieldset>
    <legend>Intensity</legend>
    <label v-for="level in levels" :key="level">
      <input v-model="intensity" type="radio" name="intensity" :value="level" />
      {{ level }}
    </label>
  </fieldset>
  <label><input v-model="composite" type="checkbox" /> composite</label>

  <VueGooey :intensity="intensity" :composite="composite">
    <svg width="256" height="256" role="img" aria-label="Rotating gooey loader">
      <g class="spin">
        <circle cx="50%" cy="30%" r="24" fill="blueviolet" />
        <circle cx="70%" cy="50%" r="24" fill="darkorchid" />
        <circle cx="50%" cy="70%" r="24" fill="darkmagenta" />
        <circle cx="30%" cy="50%" r="24" fill="rebeccapurple" />
        <circle class="spin-fast" cx="50%" cy="30%" r="24" fill="hotpink" />
        <circle class="spin-fast" cx="50%" cy="70%" r="24" fill="hotpink" />
      </g>
    </svg>
  </VueGooey>
</template>

<style>
body { font-family: system-ui, sans-serif; margin: 2rem; }
fieldset { display: inline-flex; gap: 1rem; margin-right: 1rem; border-radius: 8px; }
svg * { transform-origin: 50%; }
.spin { animation: rotate 5s linear infinite; }
.spin-fast { animation: rotate 2.5s linear infinite; }
@keyframes rotate { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spin, .spin-fast { animation: none; } }
</style>
