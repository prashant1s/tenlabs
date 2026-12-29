# TenLabs Prep

A Next.js placement-preparation library for students applying to service-based companies.

Run `npm ci` and `npm run dev` for local development. Use `npm run build` and `npm start` for a production preview.

Edit the full study guides in `core/bank.json` and the short homepage practice samples in `core/subjects.json`. Each subject identifies its reference PDF in the same directory. Company reading orders and mock prompts live in `src/lib/library.ts`.

Set `NEXT_PUBLIC_SITE_URL` to the production origin before building so canonical links and the sitemap use the correct domain. This release offers public study material. Paid lessons will require authenticated, server-side access checks before delivery.
