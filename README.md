# Begi Group website

Parent-company website for Begi Group (PRD §13): vision, companies, leadership and governance, investors, careers, news and impact, and contact.

Built with [Astro](https://astro.build) as a static site: fast on 4G, good for SEO, and cheap to host anywhere.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the build
```

Needs Node 22.12 or newer.

## Settings

Copy `.env.example` to `.env`:

- `PUBLIC_FORMS_ENDPOINT`: where the investor and contact forms POST to. While empty, the forms tell visitors to email instead.
- `PUBLIC_DRAFT_MARKERS`: `true` shows the yellow "To confirm" labels on placeholder content. Set `false` for launch.

## Content

All editable content lives in `src/content/` and `src/data/site.ts`, ready for an admin to manage later:

| What | Where |
| --- | --- |
| Companies (cards and links) | `src/content/companies.json` |
| Founder, board, management | `src/content/people.json` |
| News and impact stories | `src/content/news/*.md` |
| Job openings | `src/content/jobs/*.md` (delete all to show "no current openings") |
| Contact details, headline stats, menu | `src/data/site.ts` |

See [CONTENT-TODO.md](CONTENT-TODO.md) for everything still waiting on Begi Group.

## Brand

Colours and fonts come from the Begi Group Brand Guide: navy `#333C60` (logo navy `#212B54`), green `#45B653`, olive `#666633`, light blue `#00CCFF`, orange `#FF8F00`. The guide's fonts, TT Commons and Bahnschrift, need web licences; until then Plus Jakarta Sans and Barlow stand in (see `src/styles/global.css`).

## Referral links

Any page opened with `?ref=CODE` stores the code for 90 days and sends it with every form, as the Referral Platform needs (PRD §14.7).
