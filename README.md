# Nasaq website

A bilingual (English and Arabic) landing page for an AI agent services company. Next.js App Router, TypeScript and Tailwind CSS. "Nasaq / نسق" is a provisional name.

- [PRODUCT.md](PRODUCT.md): audience, message, and what the page may claim
- [DESIGN.md](DESIGN.md): the visual system and the reasons behind it

## Set up

You need Node.js 22.6 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The bare address sends visitors to `/ar` or `/en` according to their browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build, then serve it |
| `npm run lint`, `npm run typecheck` | Static checks |
| `npm test` | Browser tests against the production build. Run `npm run build` first |
| `npm run brand:assets` | Regenerate icons and social images. Needs `npm run dev` running |

Tests and brand assets use Playwright's browser. Install it once with `npx playwright install chromium`.

## Change the content

| To change | Edit |
| --- | --- |
| Name, tagline, email, phone, location, social and legal links | `src/config/brand.ts` |
| Any text on the page | `src/content/en.ts` and `src/content/ar.ts` |
| Colours, type, spacing | `src/app/globals.css` |
| Logo | `src/config/logo.ts` |

The two content files share one type, so a missing Arabic string fails the build.

Contact details, social links and legal pages start empty, and the page hides whatever is empty. Add them only when they exist.

### Changing the brand

1. Edit `src/config/brand.ts` and `src/config/logo.ts`.
2. Replace the name in `src/content/*.ts`. It appears in `meta`, the hero and the navigation.
3. With `npm run dev` running, run `npm run brand:assets`.
4. Check two drawings that use the letter ق from نسق: the middle tile of the hero (`src/components/sections/mosaic.tsx`) and the four steps (`process.tsx`).

## Connect the contact form

Until a channel is configured, the form tells visitors that nothing was sent and keeps their text. It never shows a false success message.

**Email.** Create a [Resend](https://resend.com) account, verify your domain, then set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`. Replies go straight to the person who wrote.

**Webhook.** Set `CONTACT_WEBHOOK_URL` to any address that accepts JSON, such as a CRM, n8n, Make or Zapier. Set `CONTACT_WEBHOOK_SECRET` too if the receiver checks a bearer token. It receives:

```json
{
  "name": "", "company": "", "email": "", "service": "qa", "message": "",
  "locale": "ar", "submittedAt": "2026-01-01T09:00:00.000Z"
}
```

With both configured, both must succeed before the visitor sees a confirmation. If only one fails, they are asked to try again, so the other may receive a duplicate.

Protection already in place: validation on the server, a hidden trap field for bots, a same-origin check, a size limit, and five submissions per address every ten minutes. That last count lives in memory, so each server instance keeps its own. For a strict limit, add a rate-limit rule for `/api/contact` in Vercel Firewall. Inquiries are never written to logs.

## Deploy to Vercel

1. Put the project in a Git repository and import it at vercel.com, or run `npx vercel` for a preview deployment. No build settings are needed.
2. Set the environment variables from `.env.example`. Set `NEXT_PUBLIC_SITE_URL` before building, because it is written into the pages.
3. Send one real inquiry from the preview and check that it arrives.
4. Promote to production.

Preview deployments tell search engines not to index them.

### Before going live

- [ ] Final name, logo and trademark check
- [ ] Domain, and `NEXT_PUBLIC_SITE_URL`
- [ ] A working contact channel, tested end to end
- [ ] Contact email, phone and location in `brand.ts`
- [ ] Privacy notice linked from `legal` in `brand.ts`. The form collects personal data, so Saudi Arabia's data protection law (PDPL) applies
- [ ] Arabic copy read by a native business reader

Keep business plans and private documents out of this folder. `.gitignore` and `.vercelignore` block PDFs, Word files and chat exports as a second line of defence.

## Structure

```
src/
  app/            routes, metadata, global styles, contact endpoint
  components/     brand parts, controls, page sections
  config/         brand facts and logo geometry
  content/        all English and Arabic text
  lib/            validation, delivery, small hooks, fonts
scripts/          brand asset generator
tests/            layout, accessibility, interaction and contact tests
public/           generated icons, social images, Arabic fonts
```

Fonts: [Commissioner](https://github.com/kosbarts/Commissioner) and [Zain](https://fonts.google.com/specimen/Zain), both under the SIL Open Font License. Licences are in `src/fonts`.
