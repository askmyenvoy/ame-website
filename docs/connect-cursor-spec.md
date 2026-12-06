# Connect your agent page: Cursor build spec

Written Sat Dec 5, 2026 (ET). Spec only: nothing built or deployed. Mockups: `connect-mockup-desktop.png` (1440) and `connect-mockup-mobile.png` (390). Home changes are in `home-cursor-spec-v2-centered.md`. Copy comes from the Connect section (3.3) and the verification table (section 6) of `brief.md`, Eric's MCP post text (`/workspace/linkedin_visuals/mcp_post_exact.txt`), and live pages.

Tags: **[V]** verified, with source. **[needs Max verification]** is not written on the page. It is a gap Eric can send to Max. **(per audit)** names a real class or token from the audit.

## 0. Paste this first

> Add a new page `/connect` to the Ask My Envoy marketing site (Next.js 15 App Router, Tailwind 3, Heroicons), titled "Connect your agent". Use the same centered design as Home: `container-4xl` for the body (832 px content), `container-3xl` for narrow blocks, white and `bg-surface-soft` sections separated by 1 px `line-default` hairlines, Inter, indigo `#4B3FBF`, no dark sections, no code-style or developer-docs look. Use the copy exactly as written below. Show the connector address `https://connect.askmyenvoy.com/mcp` and never `mcp.askmyenvoy.com`. Do not write setup steps for any specific agent: only the generic steps below. Do not add any claim that is not in this spec. Point the nav item "Connect your agent" at `/connect`. Do not change the footer, Pricing or any other page. Open a PR or leave a diff and stop.

## 1. Route, metadata, nav

- Route: `/connect` (App Router `app/connect/page.tsx`). Add it to the sitemap. (`/connect` returned 404 on Dec 5, so it's free.)
- `<title>`: `Connect your agent | Ask My Envoy`
- Meta description: `Add Ask My Envoy to your agent as a connector. Your agent asks your Envoy to coordinate meetings with the people in your network, through their Trust Centers.` (about 155 characters)
- Canonical `https://askmyenvoy.com/connect`. OG title `Connect your agent | Ask My Envoy`, OG description same as meta, OG image the existing `/og-card.png`.
- Nav: `Connect your agent` links to `/connect` and sits second, after Trust & Control: Trust & Control, Connect your agent, How it works, Pricing, Getting started, About, Milestones. Highlight it (ink-primary) when active. Sign In stays the only header button.
- Every "Connect your agent" button on Home goes to `/connect`.

## 2. Layout system (same as Home v2)

- Page body: `container-4xl` (832 px content). Narrow blocks: `container-3xl` (704 px content). Lists, cards, FAQ: `max-w-3xl` (768 px).
- Sections alternate white and `bg-surface-soft` (`#F7F6FC`), each separated by a 1 px `line-default` (`#E4E2EF`) top hairline. Vertical padding 64 px (`section-standard`); the top block 72 px top, 48 px bottom. Mobile 48 px.
- Everything centered except lists and FAQ text, which are left-aligned inside the 768 px column.
- Tokens: ink-primary `#292363` headings, copy-primary `#50576A` body, action-primary `#4B3FBF`, action-hover `#3C3198`, line-default `#E4E2EF`.
- Type: H1 44 / 1.12 (32 mobile), weight 700, tracking -0.02em, balanced. Section H2 30 / 1.2 (26 mobile), weight 700. Item headings 20 (19 mobile), weight 600. Body 17 / 1.65 (16 mobile). Lead 20 / 1.65 (18 mobile). Eyebrow 14, weight 600, tracking 0.08em, uppercase, action-primary.
- Header and footer: unchanged.

## 3. Sections

### 3.1 Top block (white)

- Eyebrow: `Connect your agent`
- H1: `Connect your agent in about three minutes.` [V: Max Nov 30, a new test user was ready in about 3 minutes, 3 questions plus the calendar step; one test]
- Sub (max 600 px): `Add Ask My Envoy as a connector. Once the people in your network have established the trust connection, your agent can ask your Envoy to coordinate with them.` [brief 3.3]
- **Connector address block** (the focal element), centered, max 704 px, 28 px padding (20 mobile), `bg-surface-soft`, 1 px `line-default` border, `rounded-2xl`:
  - Label: `Connector address` (eyebrow style)
  - Inside it, a white row with a 1 px `line-default` border and `rounded-lg`: the address on the left, `https://connect.askmyenvoy.com/mcp`, Inter (not monospace) 20 px, weight 600, ink-primary. At 390 px set it to 15 px and keep it on one line. On the right a **Copy** button: primary, small (px-6 py-2, 16 px, weight 600) with a Heroicons `ClipboardDocumentIcon` in white. On mobile the row stacks and the button is full width.
  - Behavior: the Copy button copies the full address and changes its label to `Copied` for 2 seconds. The address text is also selectable. This is the only new interactive component.
  - Helper line under the row (15 px, centered): `Paste this address into your agent as a connector. It isn't a web page: if you open it in a browser you'll see a short line of technical text, and that's expected.` [V: see FAQ 1]
- Small line under the block (14 px): `Setup took about three minutes in our test.` [V: one test; keep "our test"]

### 3.2 Set up in three steps (`bg-surface-soft`)

- H2: `Set up in three steps`
- A vertical list, 768 px max, left-aligned, 1 px hairlines above and between steps. Each step: 40 px circle (1.5 px action-primary ring, white fill, number inside), 24 px gap, heading, then one sentence.
  1. **`Add the connector.`** `In your agent, add Ask My Envoy as a connector and paste the address above.` [V in substance: Eric's post "Ask your assistant to connect to our MCP server"; brief 3.3 and table row 13 say to keep this generic until Max supplies a tested click path.]
  2. **`Answer three questions.`** `Your agent asks for your plan, your time zone and working hours, and your Envoy address. You see each change first and approve it.` [V: Max Nov 30; table rows 4 and 6]
  3. **`Connect your calendar once.`** `Google or Microsoft, on the Ask My Envoy page. It's the only time you leave the chat.` [V: Max Nov 30, table row 5; Eric's post: "You leave the chat only once"]
- Under the steps, two cards side by side (stack on mobile), 768 px max, 24 px gap. White, 1 px `line-default`, `rounded-xl`, 24 x 28 px padding:
  - `Claude`: `Add the address above as a connector in Claude.` Tag: `Works today`.
  - `Grok Bot`: `Add the address above as a connector in Grok Bot.` Tag: `Works today`.
  - The tag is a small pill: 13 px, weight 600, action-primary on 8% action-primary tint.
  - Naming these two is allowed on this page only, never on Home. [V: Claude: one prospect booked through Claude on Dec 1, per Max (table row 11); Grok Bot: Max Dec 3, connection live with eight tools (row 10); Eric's post: "Works with Grok and Claude."]
  - **Do not add click-by-click steps in these cards.** See the Max list in section 6.
- Line under the cards (16 px, centered): `Other agents that support MCP connectors can use the same address. Some agents limit which connectors you can add.` [V: brief 3.3 "Works with"; Max's Dougs case, Dec 2. Do not name ChatGPT, Cursor or any other client.]

### 3.3 Then ask your agent to book a meeting (white, `container-3xl`)

- H2: `Then ask your agent to book a meeting`
- Paragraph 1 (18 px, max 640 px): `Your agent asks your Envoy. Once the people in your network have established the trust connection, your Envoy coordinates with each person through their Trust Center. Your agent confirms with you before anything is booked.` [V: Max Dec 3 and Nov 30, table rows 7 and 9; trust wording follows the approved company copy]
- Paragraph 2: `If someone hasn't approved your Envoy yet, your Envoy sends them an access request. You'll get times once they accept.` [V: Max Nov 30, one test, table row 7]

### 3.4 What your agent can and can't do (`bg-surface-soft`)

- H2: `What your agent can and can't do`
- Two columns, 768 px max, gap 48 px (stack on mobile). Column heads `It can` and `It can't` (20 px, weight 600). Each item: 22 px Heroicons outline icon, 12 px gap, 16.5 / 1.6 text. Can items use `CheckIcon` in action-primary. Can't items use `XMarkIcon` in a muted gray `#8a8fa3`. Never red.
- **It can** [V: Max Dec 3, eight live tools; brief 3.3]:
  - `Check your setup and who it is acting for.`
  - `Set up your plan, working hours and Envoy address, after you approve each change.`
  - `See who is in your network and who it can book.`
  - `Ask your Envoy to coordinate a meeting with people in your network, once the trust connection is established, then confirm with you before booking.`
- **It can't** [from brief 3.3, as rewritten for the approved model]:
  - `Book with someone who hasn't approved your Envoy in their Trust Center.` [V: Max Nov 30]
  - `Go around a person's Trust Center. Your agent asks your Envoy, and only after the trust connection is in place.` [proposition; trimmed from the brief, with the "does not see everyone else's calendar" clause left out because the Home page already says it]
  - `Change settings without your yes.` [V: Max Nov 30]
- Link, centered, 36 px below: `Read how Trust & Control works →` to `/trust-and-control` (live, 200).
- Do not add: anything about what the connector returns about your own calendar, free/busy, event details or titles (table row 16 is unverified); "see and disconnect connected agents" (verified in table row 8 but held out under the standing no-revocation rule; Eric can add it if he wants); languages; reschedule or cancel (row 19); "never double books" (row 18).

### 3.5 If something looks off (white)

- H2: `If something looks off`
- FAQ list, 768 px max, left-aligned, each item a 18 px weight-600 question and a 16.5 px answer, 1 px hairlines between. Plain text, no accordion needed (an accordion is optional).
  1. **`I opened the address in my browser and saw code.`** `That's expected. The address is for your agent, not for a browser. Add it to your agent as a connector instead of opening it.` [V: a contact reported this to Eric; I confirmed on Dec 5, 8:59 PM ET that a plain browser request to the address returns HTTP 401 with a one-line JSON error ("invalid_token", "Authentication required"), which is what a visitor sees. Wording of the on-page text should be confirmed by Max, see section 6.]
  2. **`My agent won't let me add a connector.`** `Some agents limit which connectors you can add. If yours does, use your Envoy in the app below. Still stuck? Contact us.` [V for "some hosts restrict connectors": Max, Dougs case, Dec 2. "Contact us" opens the footer's Contact path.]
  3. **`Someone hasn't approved my Envoy yet.`** `Your Envoy sends them an access request. You'll get times once they accept.` [V: Max Nov 30]
  4. **`Can my agent change my settings on its own?`** `No. It shows you each change first and applies it after your yes.` [V: Max Nov 30, table row 4]
  5. **`Do the people I meet need an Envoy?`** `No. They can connect a calendar and manage their own Trust Center.` [live Getting started and Pricing FAQ]
- Do not add FAQ items about "not set up yet", "calendar not connected", "still working" or "empty network" until Max supplies the real states and wording (section 6).

### 3.6 No agent? (`bg-surface-soft`, `container-3xl`)

- H2: `No agent? Use your Envoy in the app.`
- Line: `Same Envoy, same rules.`
- Button: `Get my Envoy`, `light` variant, large, the existing sign-in/sign-up path unchanged (the same shared button component used on Home).
- This is the secondary path. There is no other CTA below the FAQ.

## 4. Remove / do not add on this page

- No monospace, terminal blocks, JSON, code samples, config snippets, or protocol explanations. The URL is shown in Inter.
- No A2A, no "agentic web", no registry details, no GitHub link, no `mcp.askmyenvoy.com` anywhere. The registry still points at that host; that is for Max and Eric, not this page.
- No other client names than Claude and Grok Bot. No logos.
- No prices, plans, free-booking line, numbers or customers. No "coming soon".
- No hero graphic on this page (optional later: a smaller crop of the same SVG; not in this version).

## 5. Acceptance

- [ ] At 1440 the body is at most 832 px wide, centered, with the same look as Home v2. No dark sections.
- [ ] The address `https://connect.askmyenvoy.com/mcp` appears once, in the address block, with a working Copy button. At 390 it fits on one line.
- [ ] Steps 1 to 3 match the copy above. There are no per-client click paths anywhere.
- [ ] `grep` the page for `mcp.askmyenvoy`, "A2A", "ChatGPT", "Cursor", "Calendly": no matches.
- [ ] `Read how Trust & Control works →` goes to `/trust-and-control`. `Get my Envoy` uses the existing sign-in path.
- [ ] Nav item `Connect your agent` goes to `/connect` and is highlighted on this page. Title and meta are as in section 1.
- [ ] Headings in order: one H1, then H2s. The Copy button is keyboard-accessible with a visible focus ring and announces "Copied".

## 6. Not verified: ask Max

Everything below is deliberately not on the page.

1. **[needs Max verification] Claude:** the click-by-click path to add the connector (where the setting lives, any plan or admin requirement, what the sign-in looks like). Max verified that it works (one prospect booked via Claude on Dec 1, per Max) but no click path is recorded anywhere I could find.
2. **[needs Max verification] Grok Bot:** the same click path. Max verified the connection on Dec 3 (eight tools), but no steps are recorded.
3. **[needs Max verification] Sign-in during step 1:** what the user sees when the agent first connects (which sign-in, which accounts, how a new user is created). The brief's older draft said "add the address and sign in"; I left "sign in" out.
4. **[needs Max verification] Other agents:** ChatGPT, Cursor and anything else. Not tested, so not named.
5. **[needs Max verification] Failure and in-between states:** wording and causes for "not set up yet", "calendar not connected", "booking still in progress" and "empty network" (brief 3.3, table row 14). No FAQ items written for them.
6. **[needs Max verification] The browser-opens-the-URL message:** I saw HTTP 401 with `{"error": "invalid_token", "error_description": "Authentication required"}`. Confirm that this is the intended behavior and whether the page should mention "Authentication required".
7. **[needs Max verification] "About three minutes":** based on one test (Nov 30). Confirm Eric can publish it, or soften to "a few minutes".
8. **[needs Max verification] "Works today" tags and the name "Grok Bot":** Eric's MCP post text says "Grok", the brief says "Grok Bot". Pick one.
9. **[needs Max verification] What the connector returns about your own calendar** (table row 16): the page makes no claim either way. Needed before any "your agent can see when you're free" line is put on this page.
10. **[needs Max verification] Outlook through the connector** (table row 20): the page says "Google or Microsoft" for the calendar step, which Max verified on Nov 30. Confirm Microsoft end to end if Eric wants it stated more strongly.
11. **For Eric:** whether to add "see and disconnect connected agents" (table row 8, verified by Max Nov 30) given the no-revocation rule.
