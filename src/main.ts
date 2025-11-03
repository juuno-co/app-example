import { createApp } from 'vue';
import TestAppSlide from './TestAppSlide.vue';

const scene = {
  idx: '1',
  name: 'Test Scene',
  meta: {
    title: 'Testing NPM Package!',
    backgroundColor: '#34495e',
    textColor: '#3498db',
  },
};

createApp(TestAppSlide, { scene }).mount('#app');
