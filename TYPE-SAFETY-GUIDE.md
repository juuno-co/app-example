# Type Safety Guide for Juuno External Apps

## Why Local Type Definitions?

External apps cannot import types from externalized packages (like `@juuno-sdk/app-sdk`) in Vue `<script setup>` because Vue's compiler tries to resolve them at build time, but they're only available at runtime via import maps.

## Solution: Define Types Locally

### Player Component (`src/player/AppSlide.vue`)

```vue
<script setup lang="ts">
import { computed } from 'vue';

// 1. Define your app's metadata type
interface MyAppMeta {
  title: string;
  backgroundColor: string;
  textColor: string;
}

// 2. Define props using SDK type structure
// Note: This mirrors AppSlideProps from the SDK
// SDK type: { scene: Scene | ZoneScene; preview?: boolean }
interface Props {
  scene: {
    idx: string;
    meta: MyAppMeta;
    [key: string]: unknown; // Allow other Scene/ZoneScene properties
  };
  preview?: boolean;
}

// 3. Define defaults
const defaultMeta: MyAppMeta = {
  title: 'My App',
  backgroundColor: '#ffffff',
  textColor: '#000000',
};

// 4. Use typed props
const props = defineProps<Props>();

// 5. Type-safe metadata access
const meta = computed(() => props.scene.meta || defaultMeta);
</script>

<template>
  <div :style="{ backgroundColor: meta.backgroundColor, color: meta.textColor }">
    <h1>{{ meta.title }}</h1>
  </div>
</template>
```

### Config Component (`src/config/AppConfig.vue`)

```vue
<script setup lang="ts">
// Runtime imports work fine (not in type position)
import { useAppConfigContext } from '@juuno-sdk/app-sdk';

// Define your metadata type
interface MyAppMeta {
  title: string;
  backgroundColor: string;
  textColor: string;
}

// Define defaults
const defaultMeta: MyAppMeta = {
  title: 'My App',
  backgroundColor: '#ffffff',
  textColor: '#000000',
};

// Use the context with your metadata type
const appConfigContext = useAppConfigContext<MyAppMeta>();
appConfigContext.setupScene(defaultMeta);

// Get type-safe reference to scene metadata
const { sceneMeta } = appConfigContext;
</script>

<template>
  <div>
    <input v-model="sceneMeta.title" placeholder="Title" />
    <input v-model="sceneMeta.backgroundColor" type="color" />
    <input v-model="sceneMeta.textColor" type="color" />
  </div>
</template>
```

## What Types Can You Import?

### ✅ Runtime imports (fine)
```typescript
import { useAppConfigContext, ColorPickerInput } from '@juuno-sdk/app-sdk';
import { computed, ref } from 'vue';
```

### ❌ Type imports in defineProps (breaks build)
```typescript
// DON'T DO THIS - will fail at build time
import type { AppSlideProps } from '@juuno-sdk/app-sdk';
const props = defineProps<AppSlideProps>();
```

### ✅ Type imports elsewhere (fine)
```typescript
// This works - not in defineProps
import type { Scene } from '@juuno-sdk/app-sdk';

function processScene(scene: Scene) {
  // ...
}
```

## Benefits of This Approach

1. **Full TypeScript autocomplete** - Your IDE knows the exact shape of your metadata
2. **Compile-time type checking** - Catch errors before runtime
3. **Self-documenting** - Your metadata interface is the contract
4. **No `any` types** - Full type safety throughout your app

## Common Metadata Patterns

### Simple Configuration
```typescript
interface MyAppMeta {
  url: string;
  refreshInterval: number;
  showHeader: boolean;
}
```

### Styled Configuration
```typescript
interface MyAppMeta {
  content: string;
  styles: {
    backgroundColor: string;
    textColor: string;
    fontSize: number;
    fontFamily: string;
  };
}
```

### Complex Configuration
```typescript
interface DataItem {
  label: string;
  value: number;
  color?: string;
}

interface MyAppMeta {
  title: string;
  dataSource: 'api' | 'manual';
  apiUrl?: string;
  manualData?: DataItem[];
  refreshInterval: number;
}
```

## Type-Safe Metadata Access Pattern

```typescript
// Player component
const meta = computed(() => props.scene.meta || defaultMeta);

// Now you get autocomplete:
meta.value.title // ✅ string
meta.value.backgroundColor // ✅ string
meta.value.invalidProp // ❌ TypeScript error
```

## Further Reading

- [Vue 3 TypeScript Guide](https://vuejs.org/guide/typescript/composition-api.html)
- [Juuno SDK Documentation](../external/app-sdk/README.md)
