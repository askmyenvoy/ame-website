# askmyenvoy.com Home: Cursor build spec

Written Sat Dec 5, 2026 (ET). Status: spec only. Nothing built, committed, deployed or published. Mockups: `/workspace/ame-site-brief/home-mockup-desktop.png` (1440 wide) and `home-mockup-mobile.png` (390 wide). The throwaway HTML behind them is in `/workspace/ame-site-brief/mockup/` and is a reference for look only, not code to copy.

Tags: **(per audit)** = taken from Max's Dec 3-4 audit of live site v0.2.25 (`/workspace/ame-website-audit/`, `/workspace/ame-site-audit/`) and the live CSS bundle. Class and token names are real. The component's source filename is not known, because the audit only has minified bundles. Confirm it in the repo (`askmyenvoy/ame-website`) before editing. **(verify)** = could not be verified from the audit.

---

## 0. Paste this first

> You are editing the Ask My Envoy marketing site (Next.js 15 App Router, React 18, Tailwind 3, TypeScript, Heroicons). Rebuild only the Home page (`/`), following the spec below section by section. Reuse the existing design tokens, layout classes, header, footer and button component. Do not invent new colors, fonts or a new design system. White background, Inter, indigo `#4B3FBF`, thin hairlines, no dark sections. Use the copy exactly as written. Do not add any claim, number, logo, customer, roadmap item, comparison or pricing that is not in this spec. Always say "your agent"; say "AI agent" only where the spec does. The only connector address is `https://connect.askmyenvoy.com/mcp`, never `mcp.askmyenvoy.com`. Do not touch the footer, the nav's other pages, Pricing, or any page other than Home, except the nav order change in section 8. Do not deploy. Open a PR (or leave a diff) and stop. When done, check each section's acceptance list at 1440 px and 390 px.

---

## 1. Page structure (top to bottom)

| # | Section | Background | Source of copy |
|---|---|---|---|
| 0 | Header (existing, nav reordered) | white | brief section 2 |
| 1 | Hero | white | Eric, Dec 5 |
| 2 | The bottleneck | white, hairline above | approved product-page story |
| 3 | How it works | `bg-surface-soft` | Eric, Dec 5 |
| 4 | Trust & Control (largest section) | white | Eric, Dec 5, plus live Getting started facts |
| 5 | Who it's for | `bg-surface-soft` | Eric, Dec 5 |
| 6 | Closing | white, hairline above | Eric, Dec 5 |
| 7 | Footer (existing, unchanged) | white | live |

Page wrapper stays as the live one (per audit): a `min-h-screen` div inside `main`, with each block a `section`. Use the existing container classes: `container-7xl` (max 80rem, px 1rem/1.5rem/2rem) for wide rows, `container-3xl` or `container-4xl` for narrow text. Heading, subheading and body sizes below are close to the existing `section-heading`, `section-subheading`, `item-heading`, `text-lead`, `text-body` and `text-meta` classes (per audit). Use those classes where the size matches. Where it doesn't, use the explicit size in the table and do not add a new global class.

### Tokens (per audit, live Tailwind theme)
- `ink-primary` `#292363`: headings
- `action-primary` `#4B3FBF`: buttons, links, icons, eyebrows
- `action-hover` `#3C3198`: button hover
- `copy-primary` / `copy-muted` `#50576A`: body text
- `surface-base` `#FFFFFF`; `surface-soft` `#F7F6FC`
- `line-default` `#E4E2EF`: all hairlines and card borders
- Font: Inter (already loaded, `font-sans`). No monospace anywhere, including the connector address.

### Type scale used on Home

| Role | Desktop (>= 768) | Mobile | Weight | Color |
|---|---|---|---|---|
| Hero H1 | 44 / 1.12, tracking -0.02em | 32 / 1.15 | 700 | ink-primary |
| Hero sub | 20 / 1.6 | 18 / 1.6 | 400 | copy-primary |
| Section H2 (bottleneck) | 32 / 1.2 | 28 / 1.2 | 700 | ink-primary |
| Section H2 (how it works, who it's for) | 36 / 1.2 | 28 / 1.2 | 700 | ink-primary |
| Trust H2 | 40 / 1.2 | 30 / 1.2 | 700 | ink-primary |
| Closing H2 | 40 / 1.2 | 30 / 1.2 | 700 | ink-primary |
| Item headings (steps, trust rows) | 22 / 1.35 | 19-20 / 1.35 | 600 | ink-primary |
| Body | 18 / 1.7 (trust rows 17 / 1.65) | 16-17 / 1.65 | 400 | copy-primary |
| Eyebrow | 14, tracking 0.08em, uppercase | 14 | 600 | action-primary |
| Micro / meta | 14 / 1.5 | 14 | 400 | copy-primary |

The existing `hero-heading` class is 48 / 1 on desktop and 36 / 1.25 on mobile. Do not use it for this H1. The new line is longer, so use the 44 / 1.12 size above.

---

## 2. Hero (most detail)

**Purpose:** in five seconds, say what Ask My Envoy is, what it does for your agent, and give two ways in. Replace the 1986/2026 scene entirely.

**Exact copy**
- H1: `The trusted coordination layer between your agent and your network.`
- Sub: `Your agent doesn't need everyone's calendar. It needs your Envoy.`
- Primary button: `Connect your agent`
- Secondary button: `Get my Envoy`
- Micro-line (see "Micro-line decision" below): `Your first 5 completed bookings are free. No credit card required.`
- No eyebrow, no badge, no third button, no "Works with" line in the hero.

**Layout, desktop (>= 768, designed at 1440)**
- Section: `section-hero-main` (per audit: 4rem top and bottom, 6rem from `md`). The mockup uses 80 px top and 96 px bottom. Either is fine. The H1 must start no lower than about 135 px from the page top at 1440.
- Container: `container-7xl`, which gives 1216 px of content at 1440.
- Grid: two columns, `5fr / 6fr`, gap 64 px, items vertically centered. Left column 524 px, right column 628 px at 1440.
- Left column, top to bottom, all left-aligned (the live hero is centered; this one is not):
  1. H1, max width 560 px, wraps to 3 lines at 1440: "The trusted coordination / layer between your agent / and your network."
  2. Sub, 20 px, margin-top 20 px, max width 480 px, 2 lines.
  3. Button row, margin-top 32 px, gap 16 px, buttons side by side and left-aligned.
  4. Micro-line, margin-top 16 px, 14 px.
- Right column: the one-Envoy graphic, full column width (628 px, so about 436 px tall at the SVG's 720 x 500 ratio). No frame, border, shadow, background card or caption. It already has its own soft panels. Do not crop, recolor or add labels.
- Below 1024 px the graphic may shrink with the column. Do not let it fall below about 340 px wide on tablet widths. If it would, stack as on mobile.

**Layout, mobile (< 768, designed at 390)**
- Single column, container padding 16 px (existing `container-7xl` mobile padding).
- Section padding: 40 px top, 56 px bottom.
- Stack order, exactly: H1, sub, Connect your agent, Get my Envoy, micro-line, graphic.
- H1 32 / 1.15, wraps to 4 lines at 390.
- Sub 18 px, margin-top 16 px.
- Buttons full width, stacked, 12 px gap, margin-top 28 px, each 52-56 px tall.
- Micro-line centered under the buttons.
- Graphic full width under the micro-line, margin-top 40 px (about 358 x 249). All of it must stay readable: Your agent, Your Envoy, both Trust Center tiles, and both calendars.
- Above-the-fold check: at 390 x 844 the Connect your agent button must be fully visible. In the mockup its bottom edge is at about 482 px.

**Buttons**
- Use the existing shared button component (per audit: a client component in the minified chunk `1472`, used by the header "Sign In" and the live "Get my Envoy"). It has variants `primary`, `secondary`, `text`, `light`, a `default` and a `large` size, and it opens the platform sign-in URL in a new tab. Find its source filename in the repo. **(verify)**
- **Connect your agent**: this is a navigation link, not the sign-in button. Do not use the sign-in click handler. Style it like the `primary` + `large` variant: `bg-action-primary`, white text, `hover:bg-action-hover`, `rounded-md`, `px-8 py-4`, `button-text` (18 / 28, weight 600). Render it as a Next `Link` with those classes, or give the component an `href` mode. Do not copy the sign-in handler.
- **Get my Envoy**: reuse the existing component and its existing sign-up/sign-in path unchanged (per audit it calls the platform `signin` URL). Variant `light` + `large`: white fill, `action-primary` text, 1 px `line-default` border. Same height and radius as the primary.
- Hover: keep the component's current hover. Optionally drop the `hover:scale-105` on the two hero buttons so the page feels calmer. This is a style choice, not a requirement.
- Focus: visible 2 px focus ring in `action-primary` with a 2 px offset (the live CSS already has a ring utility).
- The nav header keeps **Sign In** as its only button.

**Link targets**
- Connect your agent: the Connect your agent page, route proposed `/connect`. **That page does not exist yet.** `https://askmyenvoy.com/connect` returned 404 on Dec 5. Until it ships, link the button to `#connect`, the closing section on this same page, which holds the connector address. Switch to the page when it is live. Use the same target for the nav link and for the closing button.
- Get my Envoy: unchanged existing behavior.

**Micro-line decision**
- The agreed line was "Your first 5 completed bookings are free. No card." That exact text is not live. What is live: the Home closing block says "Your first 5 bookings are free. No credit card required.", and the Pricing FAQ says "Your first 5 completed bookings are free. No credit card or billing information is required to get started."
- So the mockup uses `Your first 5 completed bookings are free. No credit card required.`, a splice of the two live phrasings with no new claim. If Eric prefers the shorter "No card." or wants no micro-line, change or remove that one line. Nothing else depends on it.
- The micro-line must be removed if the free-bookings offer changes on Pricing. Do not add prices anywhere.

**Graphic asset**
- Source: `/workspace/ame-site-brief/hero-one-envoy.svg` (720 x 500, viewBox 0 0 720 500, text in Inter, colors already in the site palette). White-background PNG fallback: `/workspace/ame-site-brief/hero-one-envoy-white.png`.
- Copy to `public/assets/images/homepage/hero-one-envoy.svg` in the site repo. This folder already holds the 1986/2026 images (per audit). Fallback PNG next to it.
- Render with `next/image` (or a plain `img`), width 720, height 500, `priority`. Display it as responsive, full column width, height auto.
- Alt text: `Your agent asks Your Envoy to book a meeting with Alex and Sam. Your Envoy reaches each person's calendar through their own Trust Center.`
- The SVG references font-family Inter. As an `img` it uses the system Inter and falls back to system-ui if absent. If the labels render in a different face in production, inline the SVG instead, so it inherits the page's Inter. Do not convert the text to outlines without checking with Eric.
- Do not add any second illustration anywhere on the page.

**Hero acceptance checks**
- [ ] H1 and sub match the copy above character for character.
- [ ] At 1440 x 900, H1, sub, both buttons and the micro-line are visible without scrolling. In the mockup the Connect button's bottom edge is at about 508 px, so it is well above the fold.
- [ ] At 390 x 844, the Connect your agent button is visible without scrolling, and the order is H1, sub, primary, secondary, micro-line, graphic.
- [ ] The graphic shows all of: Your agent, speech bubble, Your Envoy, two Trust Center tiles, two calendars. No cropping, no horizontal scroll at 390.
- [ ] No photo of people, no 1986/2026 text, no "paper planners" anywhere in the hero.
- [ ] Both buttons are the same height. Connect your agent is the filled one.
- [ ] The primary button does not trigger the sign-in popup.

---

## 3. The bottleneck

**Purpose:** say why your agent gets stuck on scheduling, in 20 seconds of reading, without naming any competitor or product category.

**Exact copy**
- H2: `You already ask your agent to do most things. Scheduling is where it gets stuck.`
- Paragraph 1: `To book a meeting, your agent needs to know when the other people are free. They won't connect their calendar to every agent that asks, and they shouldn't have to.`
- Paragraph 2: `So you're back to email threads, links and “does Tuesday work?”, one person at a time.`
- Closing line: `That's the bottleneck. Ask My Envoy removes it.` ("That's the bottleneck." in `ink-primary`, "Ask My Envoy removes it." in `action-primary`, 22 px, weight 600.)

**Layout, desktop:** `section-standard` with 96 px top and bottom padding and a 1 px `line-default` hairline on top. Two equal columns, gap 64 px. H2 on the left (32 / 1.2, max width 520 px, 3 lines). Body on the right, max width 620 px, 18 / 1.7, 20 px between paragraphs, closing line 32 px below. Text is top-aligned with the H2's first line.
**Layout, mobile:** one column, 64 px vertical padding, H2 28 px, then body 17 px, gap 24 px, closing line 20 px.
**Components:** remove the live "A booking link works when the process is predictable" section and its link to `/booking-links-and-meeting-coordination` (per audit). New section uses plain heading and paragraph elements. No cards, icons or images.
**Acceptance:** no mention of booking links as a product, Calendly or any named tool. The word "links" appears only in paragraph 2. Section has no button.

---

## 4. How it works

**Purpose:** three steps, nothing more. Show the agent-first path, and mention the in-app path once.

**Exact copy**
- H2: `How it works`
- Step 1: `Ask your agent to book a meeting.`
- Step 2: `Your Envoy coordinates with each person through their Trust Center.`
- Step 3: `The meeting lands in your calendar.`
- Line below: `Or use your Envoy directly in the app. Same Envoy, same rules.` followed by a text link `Get my Envoy →`, same destination as the hero's secondary button.

**Layout, desktop:** `bg-surface-soft`, 96 px vertical padding, 1 px `line-default` hairline above. H2 centered, 36 px. 56 px below it, three equal columns, gap 48 px, inside `container-7xl`. Each step is a 40 px circle with a 1.5 px `action-primary` ring and white fill, holding the number (16 px, weight 600, `action-primary`). A 1 px `line-default` line runs from the first circle to the right edge behind the circles. Under each circle, 20 px gap, the step text at 22 / 1.35, weight 600, `ink-primary`, max width 300 px. The "Or use…" line is centered, 56 px below the steps, 18 px, `copy-primary`, with the link in `action-primary` weight 600.
**Layout, mobile:** H2 left-aligned, 28 px. Steps stacked vertically, each a row with the circle on the left (20 px gap) and the text on the right. The hairline runs vertically through the circle centers. The "Or use…" line is left-aligned, with the link on its own line.
**Components:** replace the live "An Envoy is an AI agent for meeting coordination" block (per audit). Step numbers are plain elements (no new icon set). No per-step descriptions, sub-lines or screenshots.
**Acceptance:** the three step texts match exactly. No mention of MCP, A2A, protocols, "agentic web" or "being built". The "Or use…" line is below all three steps and appears once.

---

## 5. Trust & Control (most space)

**Purpose:** this is where the page earns trust. Say who holds the access and why it works without handing a calendar to an agent.

**Exact copy**
- Eyebrow: `Trust & Control`
- H2: `Each person owns access to their calendar.`
- Intro: `Your agent doesn't see their calendar. It goes through your Envoy, and your Envoy goes through their Trust Center.`
- Link: `Read more about Trust & Control →` to `/trust-and-control` (live page, 200).
- Row 1: **`Access lives in their Trust Center.`** `Each person connects their calendar and controls who can coordinate with it. By default, only invited contacts.`
- Row 2: **`They decide whom to approve.`** `When your Envoy asks for access, they get a request and choose whether to approve it.`
- Row 3: **`They don't need an Envoy of their own.`** `A calendar and a Trust Center are enough for your Envoy to coordinate with them, once they've approved it.`
- Row 4: **`Your agent doesn't see their calendar.`** `It asks your Envoy. Your Envoy goes through their Trust Center.`

Rows 1 and 2 rest on the live Getting started page ("By default, only invited contacts can access your availability… they send you an access request and you decide whether to approve it"). Row 3 rests on live Getting started and Pricing. Row 4 is Eric's Dec 5 wording.

**Layout, desktop:** the largest section. 128 px top and bottom padding, `container-7xl`. Two columns, `5fr / 7fr`, gap 80 px.
- Left: eyebrow (14 px), 16 px, H2 at 40 px (max width 460 px, 3 lines), 24 px, intro at 18 / 1.7 (max width 440 px), 32 px, text link at 16 px, weight 600. The left column may be sticky while the rows scroll, but the page also works without that.
- Right: four rows inside a list with a 1 px `line-default` line above the first row and below each row. Each row is 36 px vertical padding, a 28 px Heroicons outline icon (stroke 1.5, `action-primary`) at the left, a 24 px gap, then title (22 px, weight 600, `ink-primary`) and a 17 px sentence 8 px below it (max width 520 px).
- Icons (Heroicons 24 outline, already a dependency per audit): `ShieldCheckIcon` (row 1), `CheckCircleIcon` (row 2), `UserIcon` (row 3), `LockClosedIcon` (row 4).
**Layout, mobile:** 72 px vertical padding, one column. Order: eyebrow, H2 (30 px), intro, link, then the four rows with 28 px vertical padding, 20 px icons-in-row layout (icon left, 16 px gap, titles 19 px, sentences 16 px).
**Components:** the live Home has no trust section, so build one local section component. No cards with shadows, no second graphic, no dark band.
**Do not add:** "free or busy only", "revoke", "disconnect", "see every connected agent", encryption, compliance, security badges, or any "never" claim about your own calendar. The brief marks free/busy and connector behavior as unverified, and revocation as not to be claimed.
**Acceptance:** the section is visibly the tallest on the page (taller than every other section at 1440). All four row titles and sentences match exactly. "Trust Center" is capitalized everywhere. The link goes to the live `/trust-and-control`.

---

## 6. Who it's for

**Purpose:** name the audience in one line, without naming any vendor.

**Exact copy**
- Eyebrow: `Who it's for`
- H2: `Built for people who work through their AI agent first.` (This is the only place "AI agent" appears. It is the cold first mention.)
- Supporting line: `You'd rather say “book it” than open another app.` (From the approved product-page draft.)
- Footnote: `Works with Google Calendar and Microsoft Outlook.` (Moved from the live hero, where it is already live. Text only, no logos. Optional: drop it if Eric wants nothing extra.)

**Layout:** `bg-surface-soft`, centered, 96 px (desktop) or 64 px (mobile) vertical padding, 1 px `line-default` hairline above. H2 max width 760 px, 36 px (26 px on mobile). Supporting line 18 px, 20 px below. Footnote 14 px, 32 px below.
**Do not:** name Claude, Grok, ChatGPT or any other vendor, show logos, show roles or job titles, or add testimonials, counts or "trusted by".
**Acceptance:** no vendor names. No numbers.

---

## 7. Closing

**Purpose:** one clear action.

**Exact copy**
- H2: `Ask your agent to book a meeting.`
- Button: `Connect your agent` (same style and link target as the hero's primary button).
- Label: `Connector address`
- Address: `https://connect.askmyenvoy.com/mcp`

**Layout:** white, centered, 112 px (desktop) or 72 px (mobile) vertical padding, 1 px `line-default` hairline above. Give the section `id="connect"` so the temporary `#connect` link target works. H2 40 px (30 px mobile). Button 36 px below. Then 40 px, label (14 px), 10 px, and the address in a pill: `bg-surface-soft`, 1 px `line-default` border, `rounded-lg`, 10 px vertical padding, 16 px left padding, Inter 16 px weight 500 `ink-primary` (13 px on mobile so the whole URL fits at 390), with a 32 px square copy button on its right (1 px border, white, a Heroicons `ClipboardDocumentIcon` at 16 px, `action-primary`). The copy button copies the full URL; a small "Copied" label for 2 seconds is enough. This is the only new interactive element.
**Replace** the live dark gradient closing band ("Stop coordinating meetings yourself… Get my Envoy / See how it works", per audit `bg-gradient-to-br from-ink-primary via-action-hover to-ink-primary`). The new closing is light.
**Do not:** show any other address (never `mcp.askmyenvoy.com`), mention MCP, A2A or protocols in prose, or show client-specific setup steps (those belong on the Connect page).
**Acceptance:** the URL is exactly `https://connect.askmyenvoy.com/mcp`. The URL does not wrap or overflow at 390.

---

## 8. Nav and header

- Order (center): **Trust & Control · Connect your agent · How it works · Pricing · Getting started · About · Milestones.**
- Live order is How it works, Trust & Control, Pricing, Getting started, About, Milestones (per audit). Change it to the order above and insert Connect your agent after Trust & Control.
- Right: **Sign In**, `primary` button, as live. No second button in the header.
- Connect your agent in the nav has the same target as the hero button (`/connect`, or `#connect` until that page exists). The header is sticky (per audit); keep it.
- Mobile: the hamburger menu lists the same order.

---

## 9. Remove (from the live Home)

- The "We still coordinate meetings as if we used paper planners" H1, the 1986/2026 side-by-side photos, their captions ("Are you available next Thursday?" / "Hold on, let me check.") and the "When a meeting crosses company boundaries…" paragraph. Stop using `/assets/images/homepage/scheduling_1986.webp` and `scheduling_2026.webp` on Home. Leave the files in place unless a search shows nothing else uses them. **(verify)**
- The "A booking link works when the process is predictable" section and its link to `/booking-links-and-meeting-coordination`.
- The "An Envoy is an AI agent for meeting coordination" section, including the sentence about MCP and A2A being built and the links to `/meeting-coordination` and the agentic-web article.
- The "A few minutes at a time becomes a real business cost" section, its three cards and its link to `/cost-of-meeting-coordination`.
- The dark gradient closing band ("Stop coordinating meetings yourself" / "See how it works").
- Do not delete the pages those links pointed to. They stay live and reachable by URL and sitemap. They just lose their link from Home. Flag this to Eric.

## 10. Do not change

- The footer (logo, "Take meeting coordination off your plate.", Contact, Privacy Policy, Terms of Service, © line, version string).
- Pricing, its copy, plans, prices and the free-5 wording there.
- Any page other than Home (How it works, Trust & Control, Getting started, About, Milestones, developer, learn articles, `/fr/*`, legal).
- The header logo, header height (64 px), sticky behavior and the Sign In button.
- The color tokens, Inter font loading, Tailwind theme and global CSS classes. Do not rename or alter them.
- Page `<title>`, meta description and OG tags are not in this spec. Leave them as live. (Flag: the live description says "AI meeting coordination software that handles the back-and-forth…". A later pass can align it. Not now.)
- Sign-in handler and `/api/config` platform-URL logic.
- The MCP registry entry, `.well-known` files, robots and sitemap.

## 11. Global rules for any copy you touch

- "Your agent" everywhere. "AI agent" only in the Who it's for H2.
- No Calendly or any competitor, no booking-link comparison.
- No customers, logos, counts, speed or time-saved claims, no "coming soon", no "being built", no A2A, no revocation or disconnect claim.
- No "AI-powered", "seamless", "revolutionize" or "agentic web".
- Do not write that your agent has no path to any calendar, or that it sees everyone's calendar. Only the sentences in section 5 and the hero sub talk about this.
- Short sentences, verbs first. Keep the curly quotes in “does Tuesday work?” and “book it”.

## 12. Final acceptance (whole page)

- [ ] 1440 and 390 widths: no horizontal scroll, no overlapping text, no clipped graphic.
- [ ] Section order and copy match sections 2-7 exactly.
- [ ] Only one illustration on the page (the hero SVG).
- [ ] No dark background anywhere.
- [ ] Every "Connect your agent" link (nav, hero, closing) goes to the same target.
- [ ] `grep` of the page for "mcp.askmyenvoy", "A2A", "paper planner", "1986", "booking link", "Calendly", "Claude", "Grok" returns nothing in Home content.
- [ ] Lighthouse accessibility check on Home: headings in order (one H1, then H2s), buttons have visible focus, SVG has alt text, color contrast of `copy-primary` `#50576A` on white and on `#F7F6FC` passes AA.
- [ ] Footer and Pricing are byte-for-byte unchanged in the diff.
