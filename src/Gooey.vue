<script setup lang="ts">
import { computed, useId } from 'vue'
import type { GooeyIntensity } from './types'

// class, style and listeners go to the wrapper <div>, not the <svg>.
defineOptions({ inheritAttrs: false })

const { intensity = 'medium', composite = false, id } = defineProps<{
  /** How strongly shapes blob together. */
  intensity?: GooeyIntensity
  /** Draw the original graphic back on top, keeping inner details sharp. */
  composite?: boolean
  /** ID of the SVG filter. Unique per instance by default. */
  id?: string
}>()

defineSlots<{ default?(): unknown }>()

// Not a prop default: those are evaluated once and shared by every instance.
const uid = useId()
const filterId = computed(() => id ?? `gooey-${uid}`)

const blur = computed(() => ({ weak: 8, medium: 12, strong: 16 })[intensity])

// Blurring makes shapes overlap; boosting alpha afterwards makes the edges crisp again.
const matrix = computed(() => {
  const alpha = blur.value * 6
  return `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 ${alpha} ${alpha / -2}`
})
</script>

<template>
  <!-- Zero-sized rather than display: none, which would disable the filter in some browsers. -->
  <svg width="0" height="0" aria-hidden="true" style="position: absolute; pointer-events: none">
    <defs>
      <filter :id="filterId" color-interpolation-filters="sRGB">
        <feGaussianBlur :stdDeviation="blur" />
        <feColorMatrix :values="matrix" />
        <feComposite v-if="composite" in="SourceGraphic" />
      </filter>
    </defs>
  </svg>
  <div v-bind="$attrs" :style="{ filter: `url(#${filterId})` }">
    <slot />
  </div>
</template>
