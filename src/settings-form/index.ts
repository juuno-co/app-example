import '@juuno-sdk/ui/style.css';
import { computed, defineComponent, h } from 'vue';
import {
  defineVueSettings,
  useCanSave,
  useSettingsForm,
} from '@juuno-sdk/vue';
import { ColorPickerInput, Field, InputText } from '@juuno-sdk/ui';

interface Settings {
  headline: string;
  subtitle: string;
  accentColor: string;
}

const SettingsForm = defineComponent({
  name: 'ExampleAppSettingsForm',
  setup() {
    const { field } = useSettingsForm<Settings>();
    const headline = field('headline');
    const subtitle = field('subtitle');
    const accentColor = field('accentColor');

    useCanSave(
      computed(() => headline.value.trim().length > 0),
      'Enter a headline before saving.',
    );

    return () =>
      h('div', { style: { display: 'grid', gap: '16px' } }, [
        h(Field, { label: 'Headline' }, () =>
          h(InputText, {
            modelValue: headline.value,
            'onUpdate:modelValue': (value: string) => {
              headline.value = value;
            },
          }),
        ),
        h(Field, { label: 'Subtitle' }, () =>
          h(InputText, {
            modelValue: subtitle.value,
            'onUpdate:modelValue': (value: string) => {
              subtitle.value = value;
            },
          }),
        ),
        h(Field, { label: 'Accent colour' }, () =>
          h(ColorPickerInput, {
            modelValue: accentColor.value,
            allowEmpty: false,
            'onUpdate:modelValue': (value: string) => {
              accentColor.value = value;
            },
          }),
        ),
      ]);
  },
});

export default defineVueSettings<Settings>(SettingsForm);
