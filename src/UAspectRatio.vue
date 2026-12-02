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
  /**
   * 直接子级图片/视频/画布的填充方式；不传时不干预子级样式。
   * @en Fit applied to direct img/video/canvas children; omitted by default.
   */
  fit?: 'cover' | 'contain' | 'fill' | 'none';
}

/** 共享插槽。 */
export interface Slots {
  /** 填充比例框的内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<UAspectRatioProps>(), {
  ratio: 16 / 9,
  tag: 'div',
});
const props = useComponentProps('UAspectRatio', rawProps);

defineOptions({ name: 'UAspectRatio' });

defineSlots<Slots>();

const safeRatio = computed(() =>
  Number.isFinite(props.ratio) && props.ratio > 0 ? props.ratio : 1,
);
const rootStyle = computed<Record<string, string>>(() => ({
  aspectRatio: String(safeRatio.value),
  ...(props.fit ? { '--u-aspect-ratio-fit': props.fit } : {}),
}));
</script>

<template>
  <component :is="tag" class="u-aspect-ratio" :class="{ 'has-media-fit': fit }" :style="rootStyle">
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

.u-aspect-ratio.has-media-fit :slotted(img),
.u-aspect-ratio.has-media-fit :slotted(video),
.u-aspect-ratio.has-media-fit :slotted(canvas) {
  width: 100%;
  height: 100%;
  object-fit: var(--u-aspect-ratio-fit);
}
</style>
