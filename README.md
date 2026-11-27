# UAspectRatio Aspect ratio

English | [简体中文](https://github.com/UiloOrg/kit-aspect-ratio/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Constrains content to a fixed aspect ratio; height follows the container width.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-aspect-ratio](https://github.com/UiloOrg/kit-aspect-ratio)
- Documentation：[uilo.dev/components/aspect-ratio](https://uilo.dev/components/aspect-ratio)

## Install

```bash
pnpm add @uilo/kit-aspect-ratio
```

## Usage

```ts
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
```

## Examples

### Basic usage

```vue
<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';
</script>

<template>
  <UAspectRatio :ratio="16 / 9" class="ratio-demo">
    <div class="ratio-demo__content">16 : 9</div>
  </UAspectRatio>
</template>

<style scoped>
.ratio-demo {
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio-demo__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
```

### Common ratios

```vue
<script setup lang="ts">
import { UAspectRatio } from '@uilo/kit-aspect-ratio';

const ratios = [
  { label: '4 : 3', ratio: 4 / 3 },
  { label: '1 : 1', ratio: 1 },
  { label: '21 : 9', ratio: 21 / 9 },
];
</script>

<template>
  <div class="ratios-demo">
    <UAspectRatio v-for="item in ratios" :key="item.label" :ratio="item.ratio" class="ratio">
      <div class="ratio__content">{{ item.label }}</div>
    </UAspectRatio>
  </div>
</template>

<style scoped>
.ratios-demo {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-4);
}

.ratio {
  flex: 1;
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
}

.ratio__content {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-secondary);
}
</style>
```

## API

### Props

| Prop     | Type     | Default  | Description                    |
| -------- | -------- | -------- | ------------------------------ |
| `ratio?` | `number` | `16 / 9` | Aspect ratio (width / height). |
| `tag?`   | `string` | `'div'`  | Root element tag.              |

### Slots

| Slot      | Payload | Description                    |
| --------- | ------- | ------------------------------ |
| `default` | —       | Content filling the ratio box. |
