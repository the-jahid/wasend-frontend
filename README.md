This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3005](http://localhost:3005) with your browser to see the result. Port 3000 is the backend's (`../server`), which the dashboard at `/dashboard` loads its data from.

The `.env` file needs `NEXT_PUBLIC_BASE_SERVER_URL` (the backend's address), `NEXT_PUBLIC_SITE_URL` and the two Clerk keys. The backend must use the secret key of the same Clerk app, or it rejects every dashboard request.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Blog

The guides live in `src/app/(main)/blog`, one folder per post, and `src/lib/blog.ts` lists them for the blog page, sitemap, footer, `llms.txt` and social images. A post's prices and rules come from the pages under its Sources: read those again before changing its `updated` date.

## About page and AI search

`/about` answers "what is Wasend" and lists the products with similar names, from `namesakes` in `src/lib/site.ts`. Set `aboutUpdated` there after changing the page or reading those products' sites again.

After a deploy, `npm run indexnow` tells Bing which pages changed, and Copilot and DuckDuckGo use Bing's index. Add a date, as in `npm run indexnow -- 2026-12-31`, to send only the pages changed since then. Google doesn't take part: use Request indexing in Search Console.

## Free tools

The public tools live in `src/app/(main)/tools`, and `src/lib/free-tools.ts` lists them for the hub, sitemap, footer, `llms.txt` and social images. They all run in the visitor's browser and use no backend, apart from `/api/geo`, which picks the visitor's country in the phone number boxes.
