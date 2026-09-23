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
- Signature: most-requested item first (owner thinks name is V60 or V16 — confirm from menu photo). Owner has special photos of it to use in site.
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
- Colors (owner decision): TWO colors only, taken from hero reference poster:
  - Beige/cream background ≈ `#E9DCC3` (sampled `#EDDBC7`, shadow-shifted — to be locked as token in plan phase)
  - Deep green ≈ `#273C33` (sampled pill/bottom `#273C33`/`#293D33`; arch in shadow reads darker) — to be locked as token in plan phase
  - Site should follow the poster's look/feel (`تحفة` like the poster).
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
- [ ] Owner to send: coffee MENU photo (to confirm categories + V60/V16 name/prices), special V60 photos
- [ ] NEXT STEP (agreed 2026-09-21): owner sends motion/scroll PROMPT (in English); I build a throwaway 3-page horizontal-paging TEST to validate the feel before real site work. Test = motion only, not final design.
- [x] Motion TEST built 2026-09-21 (`app/page.tsx`, `globals.css`, +motion/animejs) — lint clean, build OK. Awaiting owner feel feedback.
- [x] Mobile polish 2026-09-21 (direct Arabic request): section-name flash overlay on change (mirrors desktop curtain, anime stroke), custom easeInOutQuart tween (~950ms) for navbar/keys/dots instead of abrupt native smooth (auto-cancels on touch grab; scrollBehavior guard), per-section entrance on spy change, dots progress in both modes. Lint clean, build OK, dev 200.
- [x] Mobile curtain v2 2026-09-21 (direct Arabic request): DELETED the top pill (unreadable, wrong names). Mobile now uses the SAME full-screen curtain as desktop: tap nav = cover 150ms → hold 900ms readable → reveal 200ms + tween glides under it; swipe = settle-detect 280ms → celebrate landed section (cover/hold 700/reveal). Busy-guard prevents overlapping chains; celebratedRef keeps name always correct; mode-switch syncs celebrated. Self-review (full re-read) found + fixed one overlap bug. Lint clean, build OK, dev 200, no leftover code.
- [x] TAP-ONLY nav 2026-09-21 (direct Arabic request, anti-lag): DELETED wheel-edge switching + desktop swipe switching + mobile swipe strip (locked `overflow-x-hidden`, all sections pre-mounted, spy/settle removed). Section change now ONLY via navbar/dots/on-screen arrows/keyboard on all screens; inner card rows still swipe normally (content, not nav). Lint clean, build OK, dev 200.
- [x] Overlap fix 2026-09-21 (direct Arabic request): page switch / strip tween now START at cover-end and run UNDER the opaque curtain during hold (desktop switches at 150ms; mobile tween starts at hold-start), so reveal shows an arrived page instead of motion-after-animation. Lint clean, build OK, dev 200.
- [ ] Agree design synthesis (UPDATED 2026-09-21 per owner): full-screen horizontal pages [Hero (poster + arch + categories + address + socials) | Signature V60/V16 | category pages...], body scroll locked vertically, snap + dots/arrows affordance. Dropped: sticky chips, footer, ordering-app chrome.
- [ ] Lock design tokens (exact beige + green, AR/EN fonts) from reference poster
- [ ] Agree step-by-step PLAN first (no code before plan), then await first ENGLISH build prompt
- [ ] Replace default landing page (`app/page.tsx`), update metadata in `app/layout.tsx` — only after plan + English prompt

## Workflow Rules
1. At session start: read NOTES.md automatically, summarize where we left off, continue from there.
2. After every finished step: update NOTES.md yourself (Done/Pending/log).
3. LANGUAGE RULE (owner-set 2026-09-20): Code/edit prompts are ENGLISH ONLY. Do NOT write code or make edits based on Arabic discussion unless owner makes a direct request in Arabic. Arabic messages = context only.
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
