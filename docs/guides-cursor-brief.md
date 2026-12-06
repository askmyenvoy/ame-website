# Brief for Cursor: /guides page and four new articles

Version: Dec 6, 2026. Owner: Nico (site and SEO). Eric pastes the article text from Nora's Docs. No price, metric or "supported agents" claims anywhere.

## 1. Footer
- Add one footer link, **Guides**, pointing to `/guides`. Put it next to About and Milestones.
- Don't add it to the top menu.

## 2. The /guides page
**Layout:** the same 832 px column as the other pages, with running text capped at about 640 px. Use the agreed type scale.

**Top**
- Page title: `Guides`
- Lead: `Plain answers about AI agents, calendars and coordinating meetings with other people.`

**List** (one row per article, no cards)
- Row title: item heading style (24 px desktop / 20 px phone, semibold), and it's the link. The title goes indigo on hover, with an underline. No lift, no shadow.
- Under the title: one line of body text (18/16) with the summary.
- Rows are separated by thin dividers, the same as the FAQ.

**Order and text**

| # | Title (link) | Summary line | URL |
|---|---|---|---|
| 1 | Do you have to give every AI agent your calendar? | Why you can connect your calendar once and let your agent ask your Envoy. | `/ai-agents-calendar-access` |
| 2 | Can ChatGPT schedule meetings with other people? | What works for your own calendar, and what agreeing a time with others takes. | `/can-chatgpt-schedule-meetings` |
| 3 | Is it safe to connect ChatGPT to Google Calendar? | What it can read, what write access risks, and when to skip it. | `/chatgpt-google-calendar-safety` |
| 4 | Google Calendar MCP for scheduling: what it does and what it doesn't | Why calendar access alone doesn't coordinate a meeting with other people. | `/google-calendar-mcp-for-scheduling` |
| 5 | (existing H1, unchanged) | one line from its current intro | `/meeting-coordination` |
| 6 | (existing H1, unchanged) | one line from its current intro | `/cost-of-meeting-coordination` |
| 7 | (existing H1, unchanged) | one line from its current intro | `/booking-links-and-meeting-coordination` |

**French section:** a section heading `En français`, then the same row style.
- `/fr/coordination-reunions` (existing H1)
- `/fr/cout-coordination-reunions` (existing H1)

**End of page:** one button, `Connect your agent`, pointing to `/connect`.

**Metadata for /guides**
- Title: `Guides | Ask My Envoy`
- Description: `Plain answers about AI agents and calendars: what's safe to connect, what an agent can schedule, and how to coordinate meetings without sharing your calendar.` (this is about 160 characters; trim it if needed)
- Canonical: `https://askmyenvoy.com/guides`
- Add it to the sitemap.

## 3. Article page template (all four)
Use the same layout and look as the existing article pages: header, footer, the 832 px column, and text at about 640 px.

From top to bottom:
1. A small back link, `← Guides`, pointing to `/guides` (small note style, 14 px).
2. H1, taken from Nora's Doc as it stands.
3. A date line in the small note style: `Published <date> · Updated <date>`. Eric sets the dates.
4. Body: paste Nora's text as it is, keeping her headings (H2/H3) and links. Remove the DRAFT banner.
5. End block with two links. The primary button is `Connect your agent`, pointing to `/connect`. The secondary text link is `How access works`, pointing to `/trust-and-control`.

Byline: the company, as on the existing articles, unless Eric wants his own name.

## 4. Metadata per article

| URL | Title | Description |
|---|---|---|
| `/ai-agents-calendar-access` | `AI agents and calendar access: give it once \| Ask My Envoy` | `You don't have to give every AI agent your calendar. Connect it once to a trusted layer, and let your agents ask your Envoy. Here's how it works.` |
| `/can-chatgpt-schedule-meetings` | `Can ChatGPT schedule meetings with others? \| Ask My Envoy` | `ChatGPT can add meetings to your own calendar. Agreeing a time with someone else takes more. What works today, and what your agent needs.` |
| `/chatgpt-google-calendar-safety` | `Is ChatGPT safe with Google Calendar? \| Ask My Envoy` | `Connecting ChatGPT to Google Calendar is mostly safe if you know what you grant. What it can read, what write access risks, and when to skip it.` |
| `/google-calendar-mcp-for-scheduling` | `Google Calendar MCP for scheduling meetings \| Ask My Envoy` | `A Google Calendar MCP lets an AI agent read and edit your events. It doesn't coordinate a meeting with other people. Here's the difference and the fix.` |

For every article:
- Canonical: the page's own absolute URL on `https://askmyenvoy.com`.
- og:title and og:description: the same as the title and description. og:url: the page URL. og:image: the existing share image until the new one exists.
- Structured data: the same Article block as the existing articles (headline, description, published and modified dates, publisher Ask My Envoy, main page). No FAQ block.
- Sitemap: add the URL, with lastmod set to the publish date.
- Indexable in production. Staging stays noindex.

## 5. Links from existing pages
- On `/booking-links-and-meeting-coordination`, add a link to `/can-chatgpt-schedule-meetings` where it talks about agents or AI.
- On `/meeting-coordination`, add a link to `/ai-agents-calendar-access`.
- Nora has already put the links between the four articles, and out to Connect and Trust & Control, into the text.

## 6. Checks before production (for Max's QA)
- All four URLs, plus `/guides`, return 200 and appear in the sitemap. None of them are in the top menu.
- The footer Guides link works on desktop and phone, with a tap target of at least 44 px.
- Each page has one H1, its title and description match the tables above, and the canonical is the production URL.
- There's no DRAFT banner, and no mention of `mcp.askmyenvoy.com` in the articles.
- All links inside the articles resolve, with no 404s.
