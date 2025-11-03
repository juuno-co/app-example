<template>
  <div class="config">
    <h2>Test App Configuration</h2>
    <p>Using SDK from NPM</p>

    <div class="form-group">
      <label>Title:</label>
      <input v-model="sceneMeta.title" type="text" />
    </div>

    <div class="form-group">
      <label>Background Color:</label>
      <input v-model="sceneMeta.backgroundColor" type="color" />
    </div>

    <div class="form-group">
      <label>Text Color:</label>
      <input v-model="sceneMeta.textColor" type="color" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppConfigContext } from '@juuno-sdk/app-sdk';
import { watch } from 'vue';

// Define default metadata
const defaultMeta = {
  title: 'Test App',
  backgroundColor: '#2c3e50',
  textColor: '#ecf0f1',
};

// Use the context provided by simulator
const appConfigContext = useAppConfigContext();
appConfigContext.setupScene(defaultMeta);

// Get reactive reference to scene metadata
const { sceneMeta } = appConfigContext;

// Debug logging
console.log('[AppConfig] Initial sceneMeta:', sceneMeta);
console.log('[AppConfig] appConfigContext:', appConfigContext);

watch(sceneMeta, (newValue) => {
  console.log('[AppConfig] sceneMeta changed:', newValue);
}, { deep: true });
</script>

<style scoped>
.config {
  padding: 2rem;
  font-family: system-ui, -apple-system, sans-serif;
}

h2 {
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

input[type="text"] {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

input[type="color"] {
  width: 100px;
  height: 40px;
  border: none;
  cursor: pointer;
}
</style>
