import '@juuno-sdk/ui/style.css';
import { defineComponent, h } from 'vue';
import { defineVueSettings, useSettingsForm } from '@juuno-sdk/vue';
import { Field, InputOpacity, InputText } from '@juuno-sdk/ui';

interface OverlaySettings {
  label: string;
  opacity: number;
}

const OverlaySettingsForm = defineComponent({
  name: 'ExampleAppOverlaySettingsForm',
  setup() {
    const { field } = useSettingsForm<OverlaySettings>();
    const label = field('label');
    const opacity = field('opacity');

    return () =>
      h('div', { style: { display: 'grid', gap: '16px' } }, [
        h(Field, { label: 'Label' }, () =>
          h(InputText, {
            modelValue: label.value,
            'onUpdate:modelValue': (value: string) => {
              label.value = value;
            },
          }),
        ),
        h(Field, { label: 'Opacity' }, () =>
          h(InputOpacity, {
            modelValue: opacity.value,
            'onUpdate:modelValue': (value: number) => {
              opacity.value = value;
            },
          }),
        ),
      ]);
  },
});

export default defineVueSettings<OverlaySettings>(OverlaySettingsForm);
