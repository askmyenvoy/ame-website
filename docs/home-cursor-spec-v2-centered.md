# Home v2: centered layout and simplified ending (delta on `home-cursor-spec.md`)

Written Sat Dec 5, 2026 (ET). Spec only: nothing built, committed or deployed. Mockups: `home-mockup-desktop-v2.png` (1440) and `home-mockup-mobile-v2.png` (390). The Connect page is specified separately in `connect-cursor-spec.md`.

This replaces the layout parts of the first spec. Copy, tokens, the hero SVG, the Remove list and the Do-not-change list from `home-cursor-spec.md` still apply, except where this file says otherwise.

## 0. Paste this first

> The homepage you built from my first spec is too wide. Re-lay it out as a centered, narrow page like the original site: same sections, same copy, same tokens. Use `container-4xl` for the page body (never `container-7xl` on Home), center the headings, text and buttons, and put the hero graphic below the hero text instead of beside it. Set text widths exactly as listed below. Replace the closing's inline connector address with one button, Connect your agent, linking to `/connect`. Point every "Connect your agent" link (nav, hero, closing) at `/connect`. Do not change copy, colors, fonts, the footer, Pricing or any other page. Open a PR or leave a diff and stop.

## 1. What "original" measured

Source: the audit captures (`/workspace/ame-website-audit/homepage.html`, `pages/*.html`) and the live CSS bundle. The live homepage on Dec 5, 8:59 PM ET still serves the original markup (v0.2.25, with "We still coordinate meetings as if we used paper planners"), so these are the live values.

| Item | Original value | Source |
|---|---|---|
| Home page body container | `container-4xl` = max 56rem (896 px) including padding; padding 1rem, 1.5rem from 640, 2rem from 1024; so **832 px of content** on desktop | every Home section, per audit |
| Hero H1 | `hero-heading text-center max-w-3xl` = max 48rem (**768 px**), centered | homepage.html |
| Hero picture block | `max-w-6xl` but clamped by the 4xl container to 832 px | homepage.html |
| Body text | `text-lead text-center max-w-3xl` (**768 px**), centered | homepage.html |
| Lists | `w-full max-w-3xl divide-y divide-line-default border-y border-line-default` (**768 px**) | homepage.html |
| Section rhythm | `section-standard` = 4rem (**64 px**) top and bottom; hero `section-hero-main` 4rem, 6rem (96 px) from 768 | live CSS |
| Alignment | centered everywhere (H1, lead text, section headings, buttons) | homepage.html |
| Header and footer | `container` (max 80rem / 1280 px). Unchanged. | live CSS |
| Other pages for reference | Pricing: text in `container-4xl`, plan cards in `container-7xl`, FAQ card `max-w-3xl`. Getting started and How it works: `container-4xl` hero, `container-6xl` (72rem) for step cards. Trust: `container-5xl` and `max-w-4xl` | pages/*.html |

The first spec used `container-7xl` (1216 px content) with a two-column hero. That is why it felt wide.

## 2. Widths chosen (Home)

| Element | Width | Class to use | Where it comes from |
|---|---|---|---|
| Page body, every section | **832 px content** (896 outer) | `container-4xl` | original Home |
| Narrow sections (Who it's for, closing) | **704 px content** (768 outer) | `container-3xl` | existing container class, one step narrower |
| Hero H1 | **720 px max**, centered, balanced wrap | `max-w-[720px] mx-auto text-balance` (original is `max-w-3xl`, 768) | 48px less than the original so the 44 px H1 breaks evenly in 3 lines |
| Hero sub | 560 px max | `max-w-[560px] mx-auto` | new, keeps the sub to 2 short lines |
| Hero graphic | **720 px max**, centered | `w-full max-w-[720px] mx-auto h-auto` | the SVG's native width (720 x 500) |
| Bottleneck H2 | 720 px max | `max-w-[720px] mx-auto text-balance` | as above |
| Bottleneck paragraphs | **640 px max** | `max-w-[640px] mx-auto` (or `max-w-2xl`, 672) | readable centered line length |
| How it works steps | 3 columns across the 832 px, gap 32 px | `grid grid-cols-3 gap-8` | |
| Trust H2 and intro | H2 640 px max, intro 600 px max | | |
| Trust rows list | **768 px**, left-aligned inside | `max-w-3xl mx-auto divide-y border-y` | exactly the original Home list pattern |

Vertical rhythm: use `section-standard` (64 px) for Bottleneck, How it works and Who it's for. Trust & Control gets 80 px (`section-loose` is 5rem) so it stays the largest section. Closing 64 px. The hero keeps `section-hero-main` (96 px at 768+). This is tighter than the first spec's 96 to 128 px.

## 3. Alignment by section

| Section | Alignment | Notes |
|---|---|---|
| Hero | Centered: H1, sub, buttons, micro-line, graphic | Buttons side by side, centered, 16 px gap |
| Bottleneck | Centered | H2, then paragraphs, then the pull line. No columns. |
| How it works | Centered heading; three centered steps | Circle centered above each step text; the hairline runs behind the three circles from the first circle's center to the last one's. "Or use your Envoy…" line centered below. |
| Trust & Control | Centered eyebrow, H2, intro, link; **rows left-aligned** | Left-aligned rows read better with icons and two-line sentences. List is 768 px, centered. |
| Who it's for | Centered | `container-3xl` |
| Closing | Centered | H2 plus one button |
| Mobile (< 768) | Hero, Bottleneck, Who it's for, Closing stay centered. How it works steps become left-aligned rows (circle at the left, vertical hairline). Trust rows stay left-aligned. | Container padding 16 px |

## 4. Hero adjustments

- **Graphic below, not beside.** At 832 px content, a two-column hero leaves about 380 px for the H1 (5 or more lines) and the graphic shrinks to about 440 px, where its labels get hard to read. Stacked, the H1 is 3 lines, the graphic keeps its native 720 px, and it matches the original (centered H1, picture below).
- H1: 44 / 1.12 on desktop, weight 700, tracking -0.02em, ink-primary, centered, balanced. Mobile 32 / 1.15.
- Sub: 22 / 1.55 desktop (18 mobile), centered, margin-top 20.
- Buttons: centered row, margin-top 32; Connect your agent (filled) then Get my Envoy (light). Same component styles as in the first spec. Mobile: full width, stacked, 12 px gap.
- Micro-line: unchanged (see the first spec's decision), centered, 14 px, margin-top 16. Keep it only if the free-bookings wording is still live.
- Graphic: margin-top 56 px (36 px mobile), no frame or shadow. Do not wrap it in the original's bordered, rounded card.
- Above the fold: at 1440 x 900 the buttons end at about 487 px, so H1, sub, buttons and micro-line show and the top of the graphic peeks in. At 390 x 844 the Connect button ends at about 414 px.
- Hero top padding 96 px at 768+, 40 px on mobile.

## 5. Simplified closing

- Section: white, `container-3xl`, centered, 64 px vertical padding, hairline above (1 px `line-default`).
- H2 (38 px, 30 mobile): `Ask your agent to book a meeting.`
- One button below it, margin-top 32: `Connect your agent`, primary and large, link target **`/connect`**.
- **Remove** the inline connector-address block: the "Connector address" label, the URL pill and the copy button. The address now lives only on the Connect page. Home no longer shows `connect.askmyenvoy.com` at all.
- Remove the `id="connect"` anchor and the `#connect` fallback. All three links (nav, hero primary, closing) go to `/connect`.

## 6. Everything else on Home

Copy for Bottleneck, How it works, Trust & Control and Who it's for is unchanged from `home-cursor-spec.md`. Icons, the Trust rows, and the "Get my Envoy →" link under the steps stay as they were.

## 7. Acceptance

- [ ] No Home section uses `container-7xl` or `container-6xl`; body is `container-4xl` or `container-3xl`. Header and footer unchanged.
- [ ] At 1440, nothing in the body is wider than 832 px content except the header and footer.
- [ ] H1, headings and paragraphs are centered. Trust rows are left-aligned in a 768 px list.
- [ ] The hero graphic is below the buttons, 720 px wide at most, centered.
- [ ] Connect button visible without scrolling at 1440 x 900 and 390 x 844.
- [ ] The closing has one H2 and one button, and no URL text. The button goes to `/connect`.
- [ ] `grep` Home for "connect.askmyenvoy.com" returns nothing.
