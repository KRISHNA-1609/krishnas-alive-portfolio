# Krishna Shonka — Portfolio

Personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and Supabase Edge Functions.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` using values from the **same Supabase project**. The publishable/anon key is intended for browser use; never put service-role keys, model API keys, or email provider keys in a `VITE_*` variable. GitHub Pulse falls back to GitHub's public API if the backend is unavailable. AI insights and contact delivery require the configured Supabase project and deployed functions.

## Supabase backend setup

Link the correct Supabase project, apply the database migration, and deploy the Edge Functions:

```powershell
npx supabase login
npx supabase link --project-ref <your-project-ref>
npx supabase db push
npx supabase secrets set RESEND_API_KEY=...
npx supabase secrets set CONTACT_EMAIL=...
npx supabase secrets set 'CONTACT_FROM_EMAIL=Portfolio <portfolio@your-domain.example>'
npx supabase secrets set 'CONTACT_ALLOWED_ORIGINS=https://imkrishnaa.is-a.dev,http://localhost:8080,http://127.0.0.1:8080'
npx supabase secrets set 'AI_INSIGHTS_ALLOWED_ORIGINS=https://imkrishnaa.is-a.dev,http://localhost:8080,http://127.0.0.1:8080'
npx supabase secrets set LOVABLE_API_KEY=...
npx supabase secrets set GITHUB_TOKEN=...
npx supabase functions deploy github-stats
npx supabase functions deploy ai-insights
npx supabase functions deploy codolio-stats
npx supabase functions deploy contact
```

`GITHUB_TOKEN` is optional and remains server-side; it raises GitHub API rate limits. The AI function fetches its own minimal public GitHub context, restricts browser origins, applies a database-backed limit of six requests per minute per IP, validates model output, and keeps `LOVABLE_API_KEY` server-side. The migration creates a private rate-limit table and RPC; only the Supabase service role can use them. The contact function validates input and uses Resend; confirm the sender domain before production use. Public visitor-facing functions disable JWT verification in `supabase/config.toml` and enforce their own request controls.

The GitHub Pulse uses a direct, unauthenticated GitHub public API fallback if the Edge Function cannot be reached. This fallback exposes no GitHub token and may encounter GitHub's lower anonymous rate limit.

## Build and checks

```powershell
npm test
npm run lint
npm run build
npm run preview
```

## Deployment

Deploy as a Vite static site with the repository root as the project root, `npm run build` as the build command, and `dist` as the output directory. Set the two `VITE_SUPABASE_*` values from one matching project in the hosting provider's environment settings, then redeploy. Set backend secrets and deploy functions separately as described above.

The NeuroX card links to its live app and source repository. FraudGuard links to its source repository; no live deployment URL is configured.

`public/Krishna-Shonka-Resume.pdf` is the downloadable resume linked from the hero section.
