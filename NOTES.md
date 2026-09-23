# NOTES.md — Project Memory

> Rule: Check this file at start of every chat. After every finished step, update it yourself so a future chat can resume seamlessly.

## Who I Am
- Name: _unknown — ask_
- Role: owner of `vee_coffe`
- Location / timezone: _unknown_
- Contact / preferences: _unknown_

## Project Info
- Folder: `/Users/admin/Code/vee_coffe`
- Name: `vee` coffee shop site
- Goal: OnePage Menu site — display coffee products in a distinctive, beautiful way (more than a plain menu / availability list)
- Scope: Frontend only for now (unless idea changes). Single onepage showing products.
- MOTION TEST (built 2026-09-21 from owner English prompt): throwaway horizontal-paging prototype live in `app/page.tsx` — 3 TEST pages home/stack/projects (+`view_link` alias of home; secret/dashboard omitted as app-specific). Deps added: `motion` 13.4.0 (`motion/react` spring) + `animejs` 4.5.0 (entrance + curtain handwriting). Desktop ≥768px = full-page switcher (wheel maps both axes → horizontal, 5px edge buffer, threshold 50, 1.5s hard lock, spring 300/30, curtain overlay z-1000 portaled to body with blur 40px + 150/400/150ms phases). Mobile <768px = one continuous flex-row page (`#mobile-scroll-x`, navbar scrollIntoView, geometry scroll-spy center-based, 600px mount-ahead, 2s force-mount safety). Touch swipe 120px + edge-gated (switcher only). Keyboard arrows. No Lenis/GSAP/snap/parallax. Verified: `lint` clean, `build` OK, dev 200. Next docs consulted before coding (interactive-apps + SPA guides: client component, window guards, LayoutProps preserved).
- LAYOUT DECISION (owner, 2026-09-21): NO vertical scroll at all. Horizontal paging instead — picking a category slides sideways to its page. Full-screen pages: [Hero | Signature (V60/V16?) | one page per menu category]. No footer.
- HERO contains everything global: poster look (title + green arch), category buttons, address (`امام بوابه توشكا قدام صيدليه الصفه`), socials (`@veecoffee.eg`).
- Signature: CONFIRMED from menu 2026-09-21: `Vee 60 (Hot/Iced)` 135 + Aeropress 120 (was "V60 or V16?" — it's Vee 60). Owner has special photos of it to use in site — still pending.
- FULL MENU received 2026-09-21 (in-chat photo, ~70 items, 11 blocks): HOT COFFEE 16 (65–135) | VEE SIGNATURE 2 | ICED COFFEE 8 (105–135) | SUMMER SMOOTHIE 8 (110–135) | FRAPPE WITH COFFEE 5 (120–130) | NON COFFEE FRAPPE 3 (110–120) | HOT DRINKS 5 (70–130) | ICED DRINKS 8 (90–135) | MATCHA CORNER 7 (120–145) | BAKERY & PASTRY 3 groups (80–125) | SANDWICHES & SALADS 5 (120/130 groups). Prices EGP presumed.
- PROPOSED IA (2026-09-21, APPROVED by owner — "خلينا نجرب التقسيمة بتاعتك"): 8 tap-pages — Hero | Signature (Vee 60 + Aeropress) | Hot (16+5) | Iced Coffee (8) | Frappe (5+3) | Fresh (Smoothie 8 + Iced Drinks 8) | Matcha (7) | Food (Bakery + Sandwiches). Navbar = 8 chips, horizontally scrollable on mobile. Category pages may scroll internally (content, not nav — no conflict with tap-only rule).
- LANGUAGE (owner decision, REVISED 2026-09-23): ENGLISH ONLY across the whole site — all Arabic copy removed (verified 0 Arabic chars in code). Hero headline now `Peace of Mind Begins with Your Drink` + `Coffee crafted with care, for beautiful moments`; address in EN; category buttons/navbar EN. AR fonts (Aref Ruqaa/Cairo) + tokens still loaded but unused — keep until owner confirms they never return, then drop. `ar` labels removed from `data/menu.ts`.
- Vee 60 photos: NOT available yet — use a styled PLACEHOLDER until owner sends them.
- Stack: Next.js 16.3.5 + React 19.2.8 + Tailwind CSS v4 (`@tailwindcss/postcss`) + TypeScript 5
- Repo: git, branch `main`, single commit `a4c933a Initial commit from Create Next App` (clean status as of 2026-09-20)
- Scripts: `dev` / `build` / `start` / `lint`
- Structure: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `public/*.svg`, `next.config.ts` (empty defaults)
- State: Fresh `create-next-app` scaffold, unmodified. Default Geist font, default landing page still in place.

## Visual Identity and Constraints
- Current code: default Next.js template (unmodified). Brand lives in `image/` folder, not yet applied.
- Brand assets received 2026-09-20 in `image/` (6 files):
  - `...19.43.23.jpeg` — main logo vertical (girl holding cup, dark green on off-white) + `Vee COFFEE / BREWED TO BRIGHTEN YOUR DAY`
  - `...19.43.28 (1).jpeg` — horizontal logo lockup (icon + Vee COFFEE), same style
  - `...19.43.27 (1).jpeg` — ⭐ HERO REFERENCE poster: beige bg + deep green arch/pill/bottom wave, cup on stone, Arabic headline `روقان بالك يبدأ من مشروبك`, sub `قهوة مختارة بعناية للحظاتك الجميلة`, footer `امام بوابه توشكا قدام صيدليه الصفه` + `@veecoffee.eg` (Insta/TikTok/Snap)
  - `...19.43.26.jpeg` — white promo: cup splash + `تُحضّر لتُنير يومك / Vee في كافيه` + study/work line-art
  - `...19.43.24.jpeg` + `...19.43.27.jpeg` — beige pattern backgrounds (leaf / bean / heart line icons, dense + sparse variants)
- Colors (owner decision, REVISED 2026-09-23): beige REPLACED. New identity = paper bg `#FCF9F4` (sampled from `pattern-bg.jpg`, tiled as body backdrop) + deep green `#273C33` + sage `#3B8F6B` (owner-given). Sage used for: alternating hero buttons, price pills on light cards, light-card/medallion borders, active dot, scrollbar. Old beige `#E9DCC3` fully removed (grep-verified).
- Logo: girl-with-cup mark. Fonts (AR + EN): to be identified from posters — owner said images define them; exact font names/files still pending.
- Constraints:
  - This is NOT standard Next.js — breaking changes possible. Before writing any code, read relevant guide in `node_modules/next/dist/docs/` and heed deprecation notices.
  - Do NOT remove the `nextjs-agent-rules` block (managed by `next dev`).
  - `app/layout.tsx` uses new `LayoutProps<"/">` typing — preserve it.
  - Design target: premium / distinctive menu showcase, not a plain list. Mobile-first (most visitors on mobile); desktop/tablet secondary.
  - NO CODE until step-by-step plan is agreed (owner rule 2026-09-20). EXCEPTION: English motion-test prompt 2026-09-21 authorized the throwaway 3-page prototype (still no real site/brand code).

## What Is Done
- [2026-09-20] Initialized NOTES.md (did not exist). Recorded baseline scaffold state.
- [2026-09-20] Received project brief: `vee` onepage frontend menu site, distinctive/beautiful product showcase. No code written (per language rule).
- [2026-09-20] Received 6 brand images in `image/` + hero reference poster. Locked 2-color direction (beige + deep green), mobile-first.
- [2026-09-21] Received 4 design references (in-chat): (1) Starbucks-style app UI with side rail + detail page, (2) Matcha Series 2x2 poster, (3) owner wireframe (hero + 3 horizontal cards + 3 bottom circles ice/hot/snacks), (4) dark-green UI with overlap cards + side categories. Analyzed, no code written.
- [2026-09-21] Owner locked layout: zero vertical scroll, horizontal paging per category; hero holds categories + address + socials; signature (V60/V16?) first with special photos; no footer. Motion prompt for the slide effect to be sent separately.

## What Is Pending
- [x] Owner sent mobile GRID sketch + reference site screenshots — RECEIVED 2026-09-21
- [x] Coffee MENU photo — RECEIVED 2026-09-21 (transcribed above; Vee 60 confirmed)
- [x] IA grouping APPROVED 2026-09-21 (8 pages) + language decided (menu EN, posters AR)
- [ ] Owner to send: special Vee 60 photos (meanwhile: styled placeholder)
- [x] V60 cup image RECEIVED 2026-09-21 (in-chat photo: V60 cup + coffee splash + reader illustration, white bg, `قهوتنا هتروقك` headline). Owner wants cup cut out isolated. FILE CONFIRMED 2026-09-23 in `image/` (`WhatsApp Image 2026-09-23 at 10.07.13.jpeg`, 215KB) — cutout happens in STEP 3.
- [x] IA change 2026-09-21 (owner): MERGE plan STEP 6 (Hero) + STEP 7 (Signature) — one page: hero poster look + Vee-60 feature block inline. Pages now 7, not 8.
- [ ] NEXT STEP (agreed 2026-09-21): owner sends motion/scroll PROMPT (in English); I build a throwaway 3-page horizontal-paging TEST to validate the feel before real site work. Test = motion only, not final design.
- [x] Motion TEST built 2026-09-21 (`app/page.tsx`, `globals.css`, +motion/animejs) — lint clean, build OK. Awaiting owner feel feedback.
- [x] Mobile polish 2026-09-21 (direct Arabic request): section-name flash overlay on change (mirrors desktop curtain, anime stroke), custom easeInOutQuart tween (~950ms) for navbar/keys/dots instead of abrupt native smooth (auto-cancels on touch grab; scrollBehavior guard), per-section entrance on spy change, dots progress in both modes. Lint clean, build OK, dev 200.
- [x] Mobile curtain v2 2026-09-21 (direct Arabic request): DELETED the top pill (unreadable, wrong names). Mobile now uses the SAME full-screen curtain as desktop: tap nav = cover 150ms → hold 900ms readable → reveal 200ms + tween glides under it; swipe = settle-detect 280ms → celebrate landed section (cover/hold 700/reveal). Busy-guard prevents overlapping chains; celebratedRef keeps name always correct; mode-switch syncs celebrated. Self-review (full re-read) found + fixed one overlap bug. Lint clean, build OK, dev 200, no leftover code.
- [x] TAP-ONLY nav 2026-09-21 (direct Arabic request, anti-lag): DELETED wheel-edge switching + desktop swipe switching + mobile swipe strip (locked `overflow-x-hidden`, all sections pre-mounted, spy/settle removed). Section change now ONLY via navbar/dots/on-screen arrows/keyboard on all screens; inner card rows still swipe normally (content, not nav). Lint clean, build OK, dev 200.
- [x] Overlap fix 2026-09-21 (direct Arabic request): page switch / strip tween now START at cover-end and run UNDER the opaque curtain during hold (desktop switches at 150ms; mobile tween starts at hold-start), so reveal shows an arrived page instead of motion-after-animation. Lint clean, build OK, dev 200.
- [ ] Agree design synthesis (UPDATED 2026-09-21 per owner): full-screen horizontal pages [Hero (poster + arch + categories + address + socials) | Signature V60/V16 | category pages...], body scroll locked vertically, snap + dots/arrows affordance. Dropped: sticky chips, footer, ordering-app chrome.
- [ ] Lock design tokens (exact beige + green, AR/EN fonts) from reference poster
- [x] BUILD PLAN written 2026-09-21 (see `## Build Plan` below) — awaiting owner OK, then first ENGLISH build prompt
- [ ] Replace default landing page (`app/page.tsx`), update metadata in `app/layout.tsx` — only after plan + English prompt

## Build Plan (PROPOSED 2026-09-21 — needs owner OK, then ENGLISH build prompt)
Goal: replace the 3-page motion TEST with the real 8-page Vee menu site, reusing the proven motion engine (curtain + tap-only + overlap-switch). Bilingual: menu content EN (ltr), hero marketing AR (rtl). Mobile-first.

- [x] STEP 1 — Tokens DONE 2026-09-23 (`app/globals.css` + `app/layout.tsx`): `--color-vee-beige #E9DCC3` + `--color-vee-green #273C33` (poster-locked, exactly 2 hues), fonts self-hosted via next/font → `font-ar-display` (Aref Ruqaa 400/700 — NOTE: 500 unavailable, fixed), `font-ar` (Cairo 400/600/700), `font-en` (Baloo 2 500–800); `rounded-vee` 1.5rem + `shadow-vee-card`; body defaults beige/green/EN; scrollbar kept. Lint clean, build OK, dev 200.
- [x] STEP 2 — Menu data DONE 2026-09-23 (new `data/menu.ts`): 70 items typed `{id, name, price, priceRange?, page, note?}`, 7 PAGES with EN+AR labels, `itemsForPage()` + `formatPrice()` helpers. Counts: hero 2, hot 21, iced 8, frappe 8, fresh 16, matcha 7, food 8. Lint clean, build OK (tsc passes).
- [x] STEP 3 — Assets DONE 2026-09-23 (`public/brand/`, 10 files, 1.4MB): logo-vertical.jpg + logo-horizontal.jpg (copies) | pattern-dense.jpg + pattern-sparse.jpg (bg use) | hero-poster.jpg (OG/fallback) | girl-mark.png (mark cutout, floodfill — face kept opaque, verified clean on green) | vee60-cup.png (cup+splash isolated, white removed + corridor polygon + ink-erase; faint edge remnant possible on dark bg — owner reviews) | icon-leaf/heart/bean.png (detected programmatically by connected components, darkness-keyed, verified on green). No code changed (assets only).
- [x] STEP 4 — Layout + metadata DONE 2026-09-23 (`app/layout.tsx`, `LayoutProps` kept): title `Vee Coffee — Brewed to Brighten Your Day`, bilingual description, OG + Twitter card with `/brand/hero-poster.jpg` (1086×1448), icon = girl-mark, theme-color `#273c33`. Verified in served HTML. TODO (deploy time): set `metadataBase` to real domain or WhatsApp preview won't resolve. Lint clean, build OK.
- [x] STEP 5 — Motion engine carry-over DONE 2026-09-23 (`app/page.tsx` rewritten): 7 real pages (hero + hot/iced/frappe/fresh/matcha/food) driven by `data/menu.ts`; same curtain + tap-only + overlap timing; navbar = 7 scrollable EN chips + 7 dots; hero scaffold is AR/RTL; category scaffold = token-styled cards with real names/prices/notes. Verified: lint clean, build OK, menu strings present in client bundle. Content still scaffold — STEP 6+7 designs hero, STEP 8 designs categories.
- [x] STEP 6+7 — Hero DONE 2026-09-23 (no coffee block, per owner): AR/RTL poster page — girl-mark + Vee lockup header, green arch with inverted beige headline `روقان بالك يبدأ من مشروبك` + sub, 6 AR category buttons (same tap engine), address + `@veecoffee.eg` + Instagram/TikTok/Snapchat pills, leaf/heart/bean decorations. Signature items stay in data for later. Verified: lint clean, build OK, hero strings in client bundle, brand image serves 200.
- [x] STEP 8 — Category pages DONE 2026-09-23: vertical overlap-card lists (price pill over top edge + icon medallion over side + alternating beige/green, Matcha rhythm), sticky bilingual header (EN title + AR label + count), internal `custom-scrollbar-y` scroll (content, not nav), EN names/prices/notes from data. Verified: lint clean, build OK, dev 200, icon serves 200.
- [ ] STEP 9 — Verify: `npm run lint` clean + `npm run build` OK + dev smoke on mobile width; owner feel-check. Acceptance: zero errors, owner approves feel.
- OUT OF SCOPE (unless owner asks): ordering/cart, size/milk selectors, footer, backend, desktop-first extras.

## Workflow Rules
1. At session start: read NOTES.md automatically, summarize where we left off, continue from there.
2. After every finished step: update NOTES.md yourself (Done/Pending/log).
3. LANGUAGE RULE (owner-set 2026-09-20): Code/edit prompts are ENGLISH ONLY. Do NOT write code or make edits based on Arabic discussion unless owner makes a direct request in Arabic. Arabic messages = context only.
4. EXPLAIN-AFTER-EVERY-STEP (owner-set 2026-09-23): after each build step, explain in Arabic in detail — what code was written, what was changed, and why — before moving on.
4. Prefer editing existing files over creating new ones. No new docs unless asked.
5. Before Next.js code: check `node_modules/next/dist/docs/`.
6. Verify by running (`npm run lint` / `build` / `dev`) when code changes.
7. Git: only commit/PR when explicitly requested.

## Session Log
- 2026-09-20: No NOTES.md found → created this file. Baseline: fresh template, clean git tree. Awaiting user goal/brand brief.
- 2026-09-20: Owner briefed (in Arabic): `vee` onepage frontend menu, premium showcase. Brand assets (photos/fonts/colors) coming later. Set English-only code prompt rule. No code written.
- 2026-09-20: Received 6 brand images in `image/` + hero reference poster (in-chat). Locked direction: 2 colors (beige bg + deep green), poster look, mobile-first, no code until plan. Menu/grid/reference-sites to come from owner.
- 2026-09-21: Owner sent grid + 3 app/poster references. Key critique recorded: refs are ORDERING-APP pattern (side rail/bottom tabs/detail page) but Vee is a showcase MENU — simplify. Proposal: top sticky chips (not side/bottom), overlap product cards, arch motif from poster. Menu photo still pending (content phase).
- 2026-09-21: Owner pivoted layout: NO vertical scroll, horizontal paging (category = sideways page jump); hero = poster + categories + address + socials; signature V60/V16 first with special photos; no footer. Motion prompt coming. Gave feedback (pro/con + affordance needs).
- 2026-09-21: Agreed one-thing-at-a-time: first the motion prompt → throwaway 3-page TEST of horizontal paging to validate feel. Awaiting prompt (must be English per language rule).
- 2026-09-21: Received English motion prompt (temrevil.com system rotated 90°). Built TEST in `app/page.tsx`: desktop switcher + mobile continuous page, curtain, spy, swipe, arrows. Lint/build/dev-200 verified. Test uses Vee beige/green placeholder colors only — real brand/menu still pending.
- 2026-09-21: Owner feedback (Arabic, direct): desktop good; mobile bad — no section-name animation, scroll too fast. Polished mobile: name flash + eased tween + dots + per-section entrance. Known limit: native swipe fling speed is OS-level, can't be slowed without snap (rejected per spec).
- 2026-09-21: Owner feedback (Arabic, direct): pill still bad — wants EXACT laptop curtain on mobile, longer-readable name. Rebuilt: full curtain on tap (900ms hold) + swipe-settle celebration (700ms hold), pill deleted, overlap-guard added. Self-tested via full code re-read + lint/build/dev-200 (no physical phone here — owner confirms feel).
- 2026-09-21: Owner decision (Arabic, direct): kill ALL scroll-driven section nav (lag) — move ONLY via navbar/buttons on every screen. Deleted wheel + swipe nav, locked mobile strip, kept arrows/keys as explicit buttons. Verified lint/build/dev-200.
- 2026-09-21: Owner catch (Arabic, direct): animation played fully THEN the move happened (awkward). Fixed overlap: switch/tween runs under the closed curtain, reveal shows arrived page. Verified lint/build/dev-200.
- 2026-09-21: Motion test approved ("زي الفل"). Owner asked sequencing: menu now or something first? Answered: send menu now (many categories → IA depends on it). Still pending: menu photo, V60/V16 confirmation + photos.
- 2026-09-21: Read full NOTES.md on request. Received full menu photo (~70 items / 11 blocks), confirmed signature = Vee 60 (Hot/Iced) 135. Proposed 8-page IA grouping, awaiting approval + site-language decision + Vee 60 photos. No code written.
- 2026-09-21: Re-read full NOTES.md on request. Owner APPROVED 8-page IA, decided language (menu EN + posters AR), Vee 60 photos pending → placeholder for now. Next: agree step-by-step PLAN, then await ENGLISH build prompt. No code written.
- 2026-09-21: Wrote full 9-step BUILD PLAN into NOTES.md (tokens → data → assets → layout/metadata → engine → hero → signature → category pages → verify). Awaiting owner OK + ENGLISH build prompt. No code written.
- 2026-09-21: V60 cup photo received (in-chat); owner approved merging Hero+Signature (7 pages now). Clarified prompt flow: one short ENGLISH prompt per plan step, piece by piece. Waiting for STEP 1 prompt + image file in `image/`. No code written.
- 2026-09-23: STEP 1 prompt received (`Implement build plan step 1 (tokens)`). Implemented + verified (lint/build/dev-200). Awaiting STEP 2 prompt.
- 2026-09-23: STEP 2 prompt received (`ok start STEP 2`). Transcribed full menu into `data/menu.ts` (70 items, verified by count script) + verified (lint/build). Explained below per standing rule. Awaiting STEP 3 prompt.
- 2026-09-23: STEP 3 prompt received (`ok start STEP 3` + cut decorations per my judgment). Built `public/brand/` (10 files, all visually verified on both brand colors). Explained below per standing rule. Awaiting STEP 4 prompt.
- 2026-09-23: STEP 4 prompt received (`start STEP 4`; images = temporary until owner reshoots). Metadata done + verified in HTML. Explained below per standing rule. Awaiting STEP 5 prompt.
- 2026-09-23: STEP 5 prompt received (`ok start STEP 5`). Rewrote `app/page.tsx`: 7 data-driven pages on same engine + verified (lint/build/bundle-strings). Explained below per standing rule. Awaiting STEP 6+7 prompt.
- 2026-09-23: STEP 6+7 prompt received (`start STEP 6+7`, coffee block SKIPPED for now). Hero built (poster look, no V60 block) + verified (lint/build/bundle/image-200). Explained below per standing rule. Tweaks deferred by owner. Awaiting STEP 8 prompt.
- 2026-09-23: Navbar fix (Arabic, direct): active chip auto-centers into view on every nav (both modes) + dynamic edge fades (left/right appear only when more chips hide that way). Verified lint/build/dev-200. Explained below per standing rule.
- 2026-09-23: STEP 8 prompt received (`start STEP 8`). Category pages built (overlap cards, no photos yet) + verified (lint/build/dev-200/icon-200). Explained below per standing rule. Only STEP 9 (final verify) remains.
- 2026-09-23: RECOLOR (Arabic, direct): beige → `#FCF9F4` pattern backdrop (`public/brand/pattern-bg.jpg`, body repeat 560px, sections transparent so it shows) + sage `#3B8F6B` as second color with deep green. All beige refs replaced (grep-verified), dots fixed to sage/green (were invisible beige-on-beige). Verified lint/build/dev-200/pattern-200. Explained below per standing rule.
- 2026-09-23: Hero buttons unified to ALL sage (owner: alternating green/sage looked bad). Arch untouched. Verified lint/build.
- 2026-09-23: ENGLISH-ONLY pivot (Arabic, direct): all Arabic copy → EN (hero, header, buttons, metadata), `ar` dropped from data, 0 Arabic chars verified by script. AR fonts kept loaded (unused) pending final call. Verified lint/build.
- 2026-09-23: Pre-share fixes (Arabic, direct): Snapchat button REMOVED (404 — dots invalid in Snapchat usernames; restore when owner sends real link) | desktop capped (`max-w-md mx-auto` on hero + category lists) | header sub now count-only (`23 items`, no repeated name) | Arabic fonts + tokens DROPPED (EN-only final, lighter load). Verified lint/build/dev-200.
- 2026-09-23: Dots relocated (Arabic, direct): were bottom-center overlapping hero social buttons → now vertical side rail (right edge, active dot elongated). Desktop arrows moved to bottom corners to stay clear. Verified lint/build.
- 2026-09-23: Menu content pass (Arabic, direct): Vee 60 + Aeropress moved onto Hot page (visible normally, listed first) + 1-line EN description added to ALL 70 items (counts: hot 23, fresh 16, iced/frappe/food 8, matcha 7). Researched: Lutas=Lotus Biscoff, Potato=sweet-potato no-coffee, Dolce=condensed-milk. Cards already render notes — no page change needed. Verified lint/build/dev-200.
- 2026-09-23: Hero brand lockup centered+stacked (Arabic, direct): mark on top, name + tagline below, all centered (was horizontal row). Verified lint/build.
