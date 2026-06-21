## AGENTS.md Maintenance
- Every project must maintain an `AGENTS.md` file; create one if missing.
- For each update, check whether `AGENTS.md` needs updates.
- For major changes, pause before coding to plan the approach; ask for user confirmation when needed.

## Project Notes
- This project is a small Next.js landing/download page for RouteMova.
- Keep the public page localized for Simplified Chinese, Traditional Chinese, English, and Japanese; default to English when the visitor is outside the targeted regions.
- The default download URL is region-aware and uses RouteMova's iOS app id: `https://apps.apple.com/{region}/app/6781229176`.
- `NEXT_PUBLIC_APP_STORE_URL_TEMPLATE` can override the default download URL; use `{region}` as the region placeholder.
- Vercel Web Analytics is enabled through `@vercel/analytics/next` in `app/layout.tsx`.
- Vercel Speed Insights is enabled through `@vercel/speed-insights/next` in `app/layout.tsx`.
- `vercel.json` pins the deployment to Next.js with `.next` output. Keep it unless Vercel project settings are intentionally managed only from the dashboard.

## Error Log
- Apple public lookup for bundle id `com.routemova.app` returned no public App Store result during initial setup. The final iOS app id was later provided as `6781229176`, and the default URL now uses the fixed `/app/6781229176` format.
- This workspace has an unrelated parent `package-lock.json` under `/Users/bbgasj`; keep `outputFileTracingRoot` pinned in `next.config.ts` so Next does not infer the wrong root and scan unrelated pages during builds.
- Do not run `next build` while `next dev` is active in this project; both write `.next`, which can produce missing Turbopack runtime or manifest errors. Stop the dev server and remove `.next` before rebuilding after such a conflict.
- If Vercel can serve `/logo.png` but `/` returns platform `x-vercel-error: NOT_FOUND`, check that the project is not being served as static `public` output. The expected configuration is framework `Next.js`, root directory `.`, build command `npm run build`, and output directory `.next` or framework default.
