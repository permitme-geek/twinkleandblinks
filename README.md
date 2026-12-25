# Twinkle and Blink Services website

Source for [twinkleandblinks.com](https://twinkleandblinks.com): Next.js, React, Tailwind CSS, Supabase and Resend.

## Run it

```bash
npm ci
cp .env.example .env.local   # fill in the values
npm run dev
```

Create the database table with `supabase/leads.sql`.

## Check before pushing

```bash
npm run lint && npm test && npm run build && npm run typecheck
```

## Where things live

| To change | Edit |
| --- | --- |
| Blog posts | `src/lib/posts.ts` |
| Industry pages | `src/lib/sectors.ts` |
| Testimonials and case studies (real, permission-cleared only) | `src/lib/proof.ts` |
| Contact details | `src/lib/site.ts` (also repeated in some pages) |
| Compliance check rules | `src/lib/assessment.ts` |
| Announcement bar and its expiry date | `src/components/AnnouncementBar.tsx` |
| Privacy notice | `src/app/privacy/page.tsx` |

## Review regularly

Regulator names, thresholds and the privacy notice go out of date. Check them at least quarterly.
