import { defineComponent, h } from 'vue';
import { defineVueOverlay, useSettings } from '@juuno-sdk/vue';

interface OverlaySettings {
  label: string;
  opacity: number;
}

const Overlay = defineComponent({
  name: 'ExampleAppOverlay',
  setup() {
    const settings = useSettings<OverlaySettings>();

    return () =>
      h(
        'div',
        {
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            padding: '12px 20px',
            borderRadius: '10px',
            background: 'rgba(15, 23, 42, 0.85)',
            color: '#ffffff',
            opacity: settings.value.opacity / 100,
            fontFamily: 'system-ui, sans-serif',
            fontWeight: 600,
          },
        },
        settings.value.label,
      );
  },
});

export default defineVueOverlay<OverlaySettings>(Overlay);
