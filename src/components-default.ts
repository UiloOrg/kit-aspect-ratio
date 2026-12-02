import type { UAspectRatioProps, Slots as UAspectRatioSlots } from './UAspectRatio.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UAspectRatio?: UiloComponentDefault<UAspectRatioProps, object, UAspectRatioSlots>;
  }
}
