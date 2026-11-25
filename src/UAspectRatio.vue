<script lang="ts">
/** 宽高比容器属性。 */
export interface UAspectRatioProps {
  /**
   * 宽高比（宽 ÷ 高）。
   * @default 16 / 9
   */
  ratio?: number;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

/** 共享插槽。 */
export interface Slots {
  /** 填充比例框的内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<UAspectRatioProps>(), {
  ratio: 16 / 9,
  tag: 'div',
});

defineOptions({ name: 'UAspectRatio' });

defineSlots<Slots>();
</script>

<template>
  <component :is="tag" class="u-aspect-ratio" :style="{ aspectRatio: String(props.ratio) }">
    <slot />
  </component>
</template>

<style scoped>
.u-aspect-ratio {
  display: grid;
  width: 100%;
  overflow: hidden;
  grid-template-areas: 'content';
}

.u-aspect-ratio > :slotted(*) {
  min-width: 0;
  min-height: 0;
  grid-area: content;
}
</style>
