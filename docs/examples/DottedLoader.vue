<script setup lang="ts">
import { VueGooey } from 'vue-gooey'
</script>

<template>
  <VueGooey>
    <svg width="256" height="128" role="img" aria-label="Loading">
      <g>
        <circle class="dot" cx="25%" cy="50%" r="20" fill="darkorchid" />
        <circle class="dot delayed" cx="45%" cy="50%" r="20" fill="blueviolet" />
        <circle class="dot" cx="65%" cy="50%" r="20" fill="rebeccapurple" />
      </g>
    </svg>
  </VueGooey>
</template>

<style scoped>
.dot {
  animation: sway 0.4s ease-out infinite alternate;
}

.delayed {
  animation-delay: -0.4s;
}

@keyframes sway {
  to {
    transform: translateX(10%);
  }
}
</style>
