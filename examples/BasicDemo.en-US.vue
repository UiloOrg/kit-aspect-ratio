<script setup lang="ts">
import { UImage } from '@uilo/kit-image';

import { UAspectRatio } from '@uilo/kit-aspect-ratio';

const image = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#4f7cff"/><stop offset="1" stop-color="#22c55e"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/></svg>',
)}`;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">16 : 9 content box</h3>
      <UAspectRatio :ratio="16 / 9" class="ratio-demo">
        <div class="ratio-demo__content">16 : 9</div>
      </UAspectRatio>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Media fit</h3>
      <UAspectRatio :ratio="16 / 9" fit="cover" class="ratio-demo">
        <UImage
          :src="image"
          alt="Blue-green gradient sample"
          fit="cover"
          class="ratio-demo__media"
        />
      </UAspectRatio>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-640);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.ratio-demo {
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio-demo__media {
  width: 100%;
  height: 100%;
}

.ratio-demo__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
