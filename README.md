# Juuno External App Example

A complete example demonstrating how to build custom Juuno apps using the `@juuno-sdk/app-sdk`.

## Overview

This example app shows how to:
- Structure a Juuno external app with player and config components
- Use the Juuno SDK for building configuration UIs
- Build and export ES modules for the Juuno platform
- Test your app locally with the Juuno CLI

## Prerequisites

- Node.js 18+ or 20+
- npm or pnpm package manager

## Installation

```bash
npm install
```

## Development

### 1. Start the dev server

```bash
npm run dev
# Runs on http://localhost:3010
```

This starts Vite's development server for local development.

### 2. Build your app

```bash
npm run build
```

This creates the production-ready ES module bundles in the `dist/` directory.

### 3. Test with Juuno CLI

In a separate terminal, test your built app using the Juuno CLI simulator:

```bash
# Terminal 1: Auto-rebuild on changes
npm run build:watch

# Terminal 2: Serve the built bundle
npx serve dist -l 3010 --cors

# Terminal 3: Start the Juuno CLI simulator
npx @juuno-sdk/cli dev --app http://localhost:3010/index.js
# Opens at http://localhost:5004
```

The CLI simulator displays your app in a split-screen view:
- **Left**: Player view (how your app appears on screens)
- **Right**: Configuration UI (your app's settings interface)

## Project Structure

```
.
├── src/
│   ├── player/
│   │   ├── AppSlide.vue       # Main player component
│   │   └── index.ts           # Player export
│   ├── config/
│   │   ├── AppConfig.vue      # Configuration UI component
│   │   └── index.ts           # Config export
│   └── main.ts                # Dev server entry (for testing)
├── dist/                      # Built ES modules
│   ├── player/index.js        # Player bundle
│   └── config/index.js        # Config bundle
├── package.json               # Package configuration
├── vite.config.ts             # Build configuration
└── TYPE-SAFETY-GUIDE.md       # TypeScript setup guide
```

## How It Works

### Module Exports

The app exports two separate entry points via `package.json`:

```json
{
  "exports": {
    "./player": {
      "import": "./dist/player/index.js"
    },
    "./config": {
      "import": "./dist/config/index.js"
    }
  }
}
```

These modules are loaded by the Juuno platform using import maps.

### Player Component

The player component (`src/player/AppSlide.vue`) renders your app content on Juuno screens. It receives a `scene` prop with configuration data.

### Config Component

The config component (`src/config/AppConfig.vue`) provides a UI for users to configure your app. It uses the `useAppConfigContext()` composable from the SDK to manage scene metadata.

### Build Configuration

The `vite.config.ts` externalizes Vue and the Juuno SDK:

```typescript
export default defineConfig({
  build: {
    lib: {
      entry: {
        player: resolve(__dirname, 'src/player/index.ts'),
        config: resolve(__dirname, 'src/config/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue', '@juuno-sdk/app-sdk'],
    },
  },
});
```

This ensures your app bundle is lightweight and shares dependencies with the Juuno platform.

## TypeScript Configuration

See [TYPE-SAFETY-GUIDE.md](./TYPE-SAFETY-GUIDE.md) for details on setting up TypeScript to work correctly with the Juuno SDK and its transitive dependencies.

## SDK Features Used

This example demonstrates:

- **App Configuration Context**: Managing scene metadata with `useAppConfigContext()`
- **Scene Props**: Receiving and using scene data in player components
- **SDK Components**: Using UI components from `@juuno-sdk/app-sdk`
- **Type Safety**: Proper TypeScript types for scene metadata

## Development Workflow

1. **Edit source code**: Make changes to components in `src/`
2. **Auto-rebuild**: The `build:watch` script rebuilds on changes
3. **Refresh browser**: Manually refresh the CLI simulator at `http://localhost:5004`
4. **See changes**: Your updates appear in the simulator

## Deployment

Once your app is ready:

```bash
# Build production bundle
npm run build

# Deploy to Juuno CDN (requires API key)
npx @juuno-sdk/cli deploy --build-dir ./dist
```

The CLI will:
1. Prompt for your Juuno API key
2. Upload your app files to S3
3. Return a manifest URL
4. You add the manifest URL to your Juuno account settings

## Learn More

- **Juuno SDK Documentation**: [npm: @juuno-sdk/app-sdk](https://www.npmjs.com/package/@juuno-sdk/app-sdk)
- **Juuno CLI Documentation**: [npm: @juuno-sdk/cli](https://www.npmjs.com/package/@juuno-sdk/cli)

## License

MIT
