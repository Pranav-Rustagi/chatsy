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

Sign-up, sign-in, Google sign-in and password recovery use Supabase Auth. Copy `apps/web/.env.example` to `apps/web/.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (validated in `apps/web/src/lib/env.ts`). Both values are in the Supabase Dashboard: the project URL and the publishable key (the `sb_publishable_...` value) under Project Settings, API Keys (the Connect dialog shows them too). The older name `NEXT_PUBLIC_SUPABASE_ANON_KEY` is still accepted; the publishable name wins when both are set. When a variable is missing or invalid, the server log or browser console names it (never its value) next to the localized error in the auth screens. The app builds and tests run without real keys; the auth screens show an error until they are set.

Sign-up and password recovery expect a six-digit code by email, so configure the Supabase project first (Dashboard, Authentication):

1. Email verification must be required for sign-ups (the default on hosted projects; on the Auth Providers page, locally `auth.email.enable_confirmations`). Make sure the email one-time code is 6 digits (config key `auth.email.otp_length`, range 6 to 10, default 6) and review the **Email OTP expiration** setting.
2. Emails, Templates: put the code in the templates instead of the default `{{ .ConfirmationURL }}` link, for example `<p>Your code is {{ .Token }}</p>`:
   - **Confirm sign up** (sign-up verification and its resend).
   - **Reset password** (password recovery, requested from `/forgot-password`).
   - **Magic link** (the "Magic link or OTP" template, used when a confirmed user requests a one-time code).
3. URL Configuration: set **Site URL** to the app origin and add `<app origin>/auth/callback` (for local development `http://localhost:3000/auth/callback`) to **Redirect URLs**.

Google sign-in:

1. In Google Cloud Console (Google Auth Platform, Clients) create an OAuth client of type **Web application**. Add the app origin under **Authorized JavaScript origins** and the callback URL shown on the Supabase Google provider page under **Authorized redirect URIs**.
2. In Supabase (Authentication, Sign In / Providers, Google) enable the provider and enter the **Client ID** and **Client Secret**. Never commit these.

After signing in the app sends users to `/onboarding` unless their Supabase user metadata has `onboarded: true`, in which case it opens `/chats`.

Sign-up and password recovery respond the same way whether or not the email is registered, and sign-in shows one error for every failed attempt, so registered addresses are not revealed.

Route protection runs on the server in `apps/web/src/proxy.ts` (the Next.js 16 `proxy`, formerly middleware). For every page request it validates the session cookie with Supabase (`getUser()`), refreshes it when needed and redirects: signed-out visitors to `/chats`, `/requests`, `/settings` and `/onboarding` go to `/login` (with a safe same-origin `next` return target), and signed-in visitors to `/login`, `/signup`, `/forgot-password` and `/reset-password` go to `/chats` or `/onboarding`. To protect a new app route, add its prefix to `PROTECTED_PREFIXES` in `apps/web/src/lib/safe-next.ts`. If the Supabase variables are missing or Supabase cannot be reached, the proxy treats the visitor as signed out (protected routes redirect to `/login`) and never crashes. Sign out is in Settings and clears the session on this device.
