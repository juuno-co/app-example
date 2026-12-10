# Juuno App SDK v6 Example

Reference example of an external digital signage app built on **Juuno App SDK v6** (`contract 6.0`).

> **Tip:** You do not need to clone this repository to start a new app. Connect your coding agent to Juuno's hosted MCP server (call `developer_sdk_guide`) or scaffold a fresh project with:
>
> ```bash
> npx @juuno-sdk/cli init my-app --name "My App" --yes
> ```

## Local development

```bash
npm install
npm run dev          # Opens juuno-sim at http://localhost:5004
npm run type-check   # Strict TypeScript check
npm run build        # Builds dist/ and dist/manifest.json
```

## Register, deploy, and preview on Juuno

```bash
npx @juuno-sdk/cli login --oauth production
npx @juuno-sdk/cli register my-app --name "My App"
npx @juuno-sdk/cli deploy
npx @juuno-sdk/cli preview <app_idx> --version 1.0.0 --contract 6.0 --workspace <workspace_idx>
```

## Documentation

Read `node_modules/@juuno-sdk/app/SKILL.md`, or ask your AI coding agent connected to Juuno MCP to call `developer_sdk_guide` and `developer_sdk_docs`.
