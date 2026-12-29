<script setup lang="ts">
import { VueGooey } from 'vue-gooey'
</script>

<template>
  <VueGooey intensity="strong">
    <svg width="256" height="256" role="img" aria-label="Loading">
      <g class="spin">
        <circle cx="50%" cy="30%" r="24" fill="blueviolet" />
        <circle cx="70%" cy="50%" r="24" fill="darkorchid" />
        <circle cx="50%" cy="70%" r="24" fill="darkmagenta" />
        <circle cx="30%" cy="50%" r="24" fill="rebeccapurple" />
        <circle class="spin fast" cx="50%" cy="30%" r="24" fill="hotpink" />
        <circle class="spin fast" cx="50%" cy="70%" r="24" fill="hotpink" />
      </g>
    </svg>
  </VueGooey>
</template>

<style scoped>
.spin {
  transform-origin: 50%;
  animation: rotate 5s linear infinite;
}

.fast {
  animation-duration: 2.5s;
}

@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}
</style>
