# Juuno App SDK v6 Example

1. If connected to Juuno MCP, call `developer_sdk_guide` and read topics with `developer_sdk_docs` (or read `node_modules/@juuno-sdk/app/SKILL.md`).
2. Edit `src/manifest.json`, `src/player/index.ts`, and `src/settings-form/index.ts`. Run `npm run generate:settings` after changing `src/manifest.json`.
3. Verify locally: `npm run type-check && npm run build` (or `npx @juuno-sdk/cli verify`).
4. Preview interactively in the simulator: `npm run dev`.
5. Register once (`npx @juuno-sdk/cli register <slug> --name "<Name>"`), deploy (`npx @juuno-sdk/cli deploy`), and push a live preview (`npx @juuno-sdk/cli preview <app_idx> --version <version> --contract 6.0 --workspace <workspace_idx>`).
