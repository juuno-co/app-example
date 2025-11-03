<template>
  <div class="test-app" :style="{ backgroundColor: meta.backgroundColor, color: meta.textColor }">
    <h1>{{ meta.title }}</h1>
    <p>This app is using @juuno-sdk/app-sdk from NPM!</p>
    <p>SDK loaded successfully ✓</p>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue';

// Define your app's metadata type.
interface TestAppMeta {
  title: string;
  backgroundColor: string;
  textColor: string;
}

// Define props using SDK type structure.
// Note: AppSlideProps from SDK = { scene: Scene | ZoneScene; preview?: boolean }
interface Props {
  scene: {
    idx: string;
    meta: TestAppMeta;
    [key: string]: unknown;
  };
  preview?: boolean;
}

// Default metadata for the app.
const defaultMeta: TestAppMeta = {
  title: 'Test App',
  backgroundColor: '#2c3e50',
  textColor: '#ecf0f1',
};

const props = defineProps<Props>();

// Type-safe metadata access.
const meta = computed(() => props.scene.meta || defaultMeta);

// Debug logging
console.log('[AppSlide] Initial props.scene:', props.scene);
console.log('[AppSlide] Initial meta:', meta.value);

watch(() => props.scene.meta, (newMeta) => {
  console.log('[AppSlide] props.scene.meta changed:', newMeta);
}, { deep: true });

watch(meta, (newMeta) => {
  console.log('[AppSlide] computed meta changed:', newMeta);
}, { deep: true });
</script>

<style scoped>
.test-app {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  font-family: system-ui, -apple-system, sans-serif;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

p {
  font-size: 1.5rem;
  margin: 0.5rem 0;
}
</style>
