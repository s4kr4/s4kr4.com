# s4kr4.com

Source of [s4kr4.com](https://s4kr4.com)

## Technology

- TanStack Router
- Vite
- TypeScript
- shadcn/ui
- Storybook

## Development checks

Use pnpm 11.9.0. Install dependencies and the browser used by Storybook tests:

```sh
pnpm install
pnpm exec playwright install chromium --only-shell
```

Run the checks:

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm test
pnpm build
```
