# Cyclika Monorepo

A future-proof monorepo for Cyclika, featuring:

- **@cyclika/core**: Core ring buffer and policies (TypeScript, ESM+CJS)
- **@cyclika/lab**: React visualizer playground (Vite + React + TS)
- **@cyclika/utils**: Shared helpers for Rx, animators, etc. (optional)

## Structure

```
cyclika/
├── packages/
│   ├── core/
│   ├── lab/
│   └── utils/
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

- Use `pnpm install` to bootstrap all workspaces.
- Each package has its own README and build/test scripts.