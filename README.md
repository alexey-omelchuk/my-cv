# Alexey Omelchuk – CV website

Personal CV website (Next.js 16, Tailwind, Framer Motion), bilingual: `/es` and `/en`.

The same code is deployed twice:

| Site | Repo | Default language (`site.config.ts`) |
|---|---|---|
| https://cv-alexey-es.calexia.es | `alexey-omelchuk/cv-alexey-es` | `es` |
| https://cv-alexey.calexia.es | `alexey-omelchuk/my-cv` | `en` |

- Texts per language: `components/es/*` and `components/en/*`.
- Page layout and section order: `components/HomePage.tsx`.
- Language selector: `components/LanguageSwitcher.tsx`.

## Run locally

```bash
npm ci
npm run dev   # http://localhost:3000 -> redirects to /es or /en
```

## Security and dependencies

- Security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) in `next.config.ts`.
- `.github/workflows/ci.yml`: install, `npm audit --audit-level=high` and build on every push.
- `.github/workflows/deps-autofix.yml`: **every day** updates every package to its newest version (majors included),
  runs `npm audit fix` and `npm audit fix --force`, checks the build and pushes. If the newest versions break the
  build it falls back to safe (minor/patch) updates. Coolify redeploys on every push. If a vulnerability with no fix
  is left, the run fails and GitHub sends an email.
- `.github/dependabot.yml`: keeps the GitHub Actions used by the workflows up to date (monthly).
