# Agents

## Cursor Cloud specific instructions

### Project layout
- The actual application (a Next.js 16 / React 19 "Daily Calendar" for logging payment reminder events and tasks) lives in the `Agents/` subdirectory, **not** the repo root. Run all `npm` commands from `Agents/` (e.g. `cd Agents`).
- Standard commands are documented in `Agents/README.md` (`npm run dev`, `npm run lint`, `npm test`, `npm run build`). Reference those instead of memorizing new ones.

### Non-obvious notes
- This is a purely client-side app: entries are stored in the browser via `localStorage`, so there is no backend, database, or environment variable/secret to configure. Data does not persist across different browsers or private sessions.
- `npm run dev` uses Turbopack and serves on http://localhost:3000.
- Tests use Vitest (`npm test` runs `vitest run`); lint uses ESLint flat config with `eslint-config-next`.
- Node 22 works fine for this project.
