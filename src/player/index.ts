import { defineComponent, h } from 'vue';
import {
  defineVuePlayer,
  usePlayerContext,
  useSettings,
} from '@juuno-sdk/vue';

interface Settings {
  headline: string;
  subtitle: string;
  accentColor: string;
}

const Player = defineComponent({
  name: 'ExampleAppPlayer',
  setup() {
    const ctx = usePlayerContext<Settings>();
    const settings = useSettings<Settings>();

    return () =>
      h(
        'div',
        {
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: ctx.view === 'thumbnail' ? '6px' : '16px',
            width: '100%',
            height: '100%',
            padding: ctx.view === 'thumbnail' ? '12px' : '48px',
            boxSizing: 'border-box',
            background: settings.value.accentColor,
            color: '#ffffff',
            fontFamily: 'system-ui, sans-serif',
            textAlign: 'center',
          },
        },
        [
          h(
            'h1',
            {
              style: {
                margin: 0,
                fontSize:
                  ctx.view === 'thumbnail' ? '20px' : 'clamp(36px, 6vw, 84px)',
                fontWeight: 700,
                lineHeight: 1.15,
              },
            },
            settings.value.headline,
          ),
          h(
            'p',
            {
              style: {
                margin: 0,
                fontSize:
                  ctx.view === 'thumbnail' ? '12px' : 'clamp(18px, 2.5vw, 32px)',
                opacity: 0.9,
              },
            },
            settings.value.subtitle,
          ),
        ],
      );
  },
});

export default defineVuePlayer<Settings>(Player);
