Migration notes — Next.js + Payload migration scaffold

What I added:
- `app/` skeleton with route placeholders mirroring the current Vite app routes.
- `next.config.ts` and `next-env.d.ts` for Next.js App Router.

Next steps:
1. Convert each `src/pages/*` file into `app/*` server components, preserving URLs.
2. Create `layout.tsx` variants that reuse existing `src/components/layout/*` after adapting them to Next Link APIs.
3. Scaffold Payload CMS and create collections, then import data from `src/data/*`.
