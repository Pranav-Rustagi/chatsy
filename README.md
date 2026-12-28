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

## Localisation

All user-visible text lives in `apps/web/messages/<locale>.json` (English is `en.json`) and is read with `next-intl` (`useTranslations` in components, `getTranslations` on the server). Message keys are typed from `en.json`.

The locale is resolved without changing URLs: the user setting first, then the `NEXT_LOCALE` cookie, then the browser `Accept-Language`, then English (`apps/web/src/i18n/resolve-locale.ts`).

To add a language, add its code to `locales` in `apps/web/src/i18n/config.ts` and create `messages/<code>.json` with the same keys. No component changes are needed.

`pnpm lint` fails on hardcoded text in JSX (`i18next/no-literal-string`, scoped to `apps/web/src`, excluding tests and `components/ui`).

## CI

GitHub Actions runs lint, format check, tests and build on pull requests and pushes to main. It runs only when source, package or config files change, so documentation-only changes do not trigger it.

## Authentication

Sign-up and email verification use Supabase Auth. Copy `apps/web/.env.example` to `apps/web/.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (validated in `apps/web/src/lib/env.ts`). The app builds and tests run without real keys; sign-up shows an error until they are set.

Sign-up expects a six-digit code by email, so configure the Supabase project first (Dashboard, Authentication):

1. Email verification must be required for sign-ups (the default on hosted projects; on the Auth Providers page, locally `auth.email.enable_confirmations`). Make sure the email one-time code is 6 digits (config key `auth.email.otp_length`, range 6 to 10, default 6) and review the **Email OTP expiration** setting.
2. Emails, Templates, **Confirm sign up**: replace the default `{{ .ConfirmationURL }}` link with the code, for example `<p>Your verification code is {{ .Token }}</p>`. Resending a code uses this same template.

Sign-up shows the same next step whether or not the email is already registered, so registered addresses are not revealed.
