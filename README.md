# Chatsy

A real-time chat application.

## Stack

- pnpm monorepo
- Next.js (App Router), TypeScript, Tailwind CSS

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- pnpm (via `corepack enable`)

## Usage

```sh
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm test
pnpm format
pnpm format:check
```

## CI

GitHub Actions runs lint, format check, tests and build on pull requests and pushes to main. It runs only when source, package or config files change, so documentation-only changes do not trigger it.
