'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { animate, stagger } from 'animejs';
import { PAGES, formatPrice, itemsForPage, type PageId } from '../data/menu';

/* ------------------------------------------------------------------ */
/* STEP 5 — the 7 real Vee pages on the approved motion engine.        */
/* Same feel as the TEST: curtain + tap-only nav (navbar / dots /     */
/* arrows / keys), overlap switch under the curtain. No wheel nav,     */
/* no swipe nav, no snap. Content here is wired to data/menu.ts but    */
/* still scaffold — STEP 6+7 designs hero, STEP 8 designs categories.  */
/* ------------------------------------------------------------------ */

const ORDER: PageId[] = PAGES.map((p) => p.id);

const ALIAS: Record<string, PageId> = { view_link: 'hero' };

function resolvePage(name: string): PageId {
  if ((ORDER as readonly string[]).includes(name)) return name as PageId;
  return ALIAS[name] ?? 'hero';
}

function labelOf(id: PageId): string {
  return PAGES.find((p) => p.id === id)?.en ?? id;
}

const TAP_SCROLL_MS = 950;
/* Mobile curtain timing (desktop uses the 150/550/700 navigate chain) */
const CURTAIN_COVER_MS = 150;
const MOBILE_HOLD_TAP_MS = 900;
const MOBILE_REVEAL_MS = 200;

const sectionVariants = {
  enter: (dir: number) =>
    dir !== 0
      ? { x: dir > 0 ? '100vw' : '-100vw', y: 0, opacity: 1, scale: 0.95 }
      : {},
  center: { x: 0, y: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir < 0 ? '100vw' : '-100vw' }),
};

const sectionTransition = { x: { type: 'spring' as const, stiffness: 300, damping: 30 } };

type Curtain = { name: PageId; dir: number; phase: 'cover' | 'hold' | 'reveal' } | null;

/* Custom eased programmatic scroll (native smooth is too fast/abrupt).
   NOTE: temporarily forces scrollBehavior auto — the CSS class sets
   smooth, which would fight the rAF tween. */
let mobileTweenId: number | null = null;
let tweenContainer: HTMLElement | null = null;

function cancelMobileTween() {
  if (mobileTweenId !== null) {
    cancelAnimationFrame(mobileTweenId);
    mobileTweenId = null;
  }
  if (tweenContainer) {
    tweenContainer.style.scrollBehavior = '';
    tweenContainer = null;
  }
}

function tweenStripTo(container: HTMLElement, targetLeft: number, duration = TAP_SCROLL_MS) {
  cancelMobileTween();
  const start = container.scrollLeft;
  const dist = targetLeft - start;
  if (Math.abs(dist) < 1) return;
  container.style.scrollBehavior = 'auto';
  tweenContainer = container;
  const t0 = performance.now();
  const easeInOutQuart = (t: number) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  const frame = (now: number) => {
    const t = Math.min(1, (now - t0) / duration);
    container.scrollLeft = start + dist * easeInOutQuart(t);
    if (t < 1) {
      mobileTweenId = requestAnimationFrame(frame);
    } else {
      mobileTweenId = null;
      container.style.scrollBehavior = '';
      tweenContainer = null;
    }
  };
  mobileTweenId = requestAnimationFrame(frame);
}

function stripSectionLeft(container: HTMLElement, id: string): number | null {
  const sec = document.getElementById(id);
  if (!sec) return null;
  let left = 0;
  let node: HTMLElement | null = sec;
  while (node && node !== container) {
    left += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  return left;
}

/* STEP 6+7 — hero (poster look, AR/RTL). Coffee/signature block
   intentionally skipped for now (owner: later). Category buttons
   navigate via the same tap engine. */
function HeroPage({ go }: { go: (target: string) => void }) {
  const cats = PAGES.filter((p) => p.id !== 'hero');
  return (
    <div
      className="relative flex h-full flex-col overflow-y-auto px-6 pt-20 pb-8"
      lang="ar"
      dir="rtl"
    >
      {/* line-icon decorations (brand pattern family) */}
      <Image
        src="/brand/icon-leaf.png"
        alt=""
        aria-hidden
        width={32}
        height={51}
        className="pointer-events-none absolute top-24 left-4 -rotate-12 opacity-60"
      />
      <Image
        src="/brand/icon-heart.png"
        alt=""
        aria-hidden
        width={30}
        height={28}
        className="pointer-events-none absolute top-[46%] right-5 opacity-60"
      />
      <Image
        src="/brand/icon-bean.png"
        alt=""
        aria-hidden
        width={28}
        height={28}
        className="pointer-events-none absolute bottom-40 left-6 rotate-12 opacity-60"
      />

      {/* brand row */}
      <div data-enter className="flex items-center gap-3">
        <Image
          src="/brand/girl-mark.png"
          alt="Vee Coffee"
          width={48}
          height={82}
          className="h-16 w-auto"
          priority
        />
        <div>
          <p className="font-en text-xl font-extrabold tracking-wide text-vee-green" dir="ltr">
            Vee COFFEE
          </p>
          <p
            className="font-en text-[10px] tracking-[0.22em] text-vee-green/70"
            dir="ltr"
          >
            BREWED TO BRIGHTEN YOUR DAY
          </p>
        </div>
      </div>

      {/* green arch with inverted headline (poster, flipped) */}
      <div
        data-enter
        className="bg-vee-green mt-5 rounded-t-[9rem] px-6 pt-12 pb-7 text-center"
      >
        <h1 className="font-ar-display text-vee-beige text-4xl leading-[1.3] font-bold">
          روقان بالك
          <br />
          يبدأ من مشروبك
        </h1>
        <p className="font-ar text-vee-beige/80 mt-3 text-base">
          قهوة مختارة بعناية للحظاتك الجميلة
        </p>
      </div>

      {/* category buttons */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {cats.map((c) => (
          <button
            key={c.id}
            data-enter
            onClick={() => go(c.id)}
            className="bg-vee-green text-vee-beige font-ar rounded-full py-3 text-lg font-bold active:scale-95"
          >
            {c.ar}
          </button>
        ))}
      </div>

      {/* address + socials (the only "footer" — lives on hero by design) */}
      <div className="mt-auto pt-6 text-center">
        <p data-enter className="font-ar text-vee-green text-base font-semibold">
          امام بوابه توشكا قدام صيدليه الصفه
        </p>
        <p data-enter className="font-en mt-1 text-sm text-vee-green/70" dir="ltr">
          @veecoffee.eg
        </p>
        <div data-enter className="mt-3 flex items-center justify-center gap-2" dir="ltr">
          <a
            href="https://instagram.com/veecoffee.eg"
            target="_blank"
            rel="noreferrer"
            className="font-en border-vee-green/30 text-vee-green rounded-full border px-4 py-1.5 text-xs font-bold"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com/@veecoffee.eg"
            target="_blank"
            rel="noreferrer"
            className="font-en border-vee-green/30 text-vee-green rounded-full border px-4 py-1.5 text-xs font-bold"
          >
            TikTok
          </a>
          <a
            href="https://snapchat.com/add/veecoffee.eg"
            target="_blank"
            rel="noreferrer"
            className="font-en border-vee-green/30 text-vee-green rounded-full border px-4 py-1.5 text-xs font-bold"
          >
            Snapchat
          </a>
        </div>
      </div>
    </div>
  );
}

/* STEP 8 — category pages. No product photos exist yet, so the overlap
   language comes from the refs another way: price pill overlapping the
   card edge + icon medallion overlapping the side + alternating
   beige/green labels (Matcha-poster rhythm). Internal vertical scroll
   is content scroll, not nav — allowed under the tap-only rule. */
const CARD_ICONS = [
  '/brand/icon-bean.png',
  '/brand/icon-leaf.png',
  '/brand/icon-heart.png',
];

function PageBody({ page }: { page: PageId }) {
  const items = itemsForPage(page);
  const meta = PAGES.find((p) => p.id === page);
  return (
    <div className="flex h-full flex-col pt-20">
      <div className="custom-scrollbar-y min-h-0 flex-1 overflow-y-auto px-[6vw] pb-24">
        <header data-enter className="bg-vee-beige/90 sticky top-0 z-10 pt-1 pb-4 backdrop-blur">
          <h1 className="font-en text-vee-green text-4xl font-extrabold">
            {meta?.en}
          </h1>
          <p className="font-ar text-vee-green/70 mt-1 text-lg">
            {meta?.ar} · {items.length} أصناف
          </p>
        </header>
        <div className="flex flex-col gap-4 pt-2">
          {items.map((item, i) => {
            const dark = i % 2 === 1;
            return (
              <article
                key={item.id}
                data-enter
                className={`relative rounded-vee py-4 pr-4 pl-16 ${
                  dark
                    ? 'bg-vee-green text-vee-beige shadow-vee-card'
                    : 'bg-vee-beige text-vee-green border-vee-green/20 border-2'
                }`}
              >
                {/* price pill overlapping the top edge */}
                <span
                  className={`font-en absolute -top-3 right-5 rounded-full px-3.5 py-1 text-base font-extrabold shadow ${
                    dark ? 'bg-vee-beige text-vee-green' : 'bg-vee-green text-vee-beige'
                  }`}
                >
                  {formatPrice(item)}
                </span>
                {/* icon medallion overlapping the side */}
                <span
                  className={`bg-vee-beige absolute top-1/2 -left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full shadow ${
                    dark ? '' : 'border-vee-green/20 border-2'
                  }`}
                >
                  <Image
                    src={CARD_ICONS[i % CARD_ICONS.length]}
                    alt=""
                    aria-hidden
                    width={26}
                    height={26}
                    className="h-6 w-6 object-contain"
                  />
                </span>
                <h3 className="font-en text-xl leading-snug font-bold">{item.name}</h3>
                {item.note ? (
                  <p
                    className={`font-en mt-0.5 text-xs ${
                      dark ? 'text-vee-beige/70' : 'text-vee-green/60'
                    }`}
                  >
                    {item.note}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function VeeMenu() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [current, setCurrent] = useState<PageId>('hero');
  const [dir, setDir] = useState(0);
  const [curtain, setCurtain] = useState<Curtain>(null);
  const [mobileActive, setMobileActive] = useState<PageId>('hero');
  const [mountedSections] = useState<PageId[]>([...ORDER]);

  const currentRef = useRef<PageId>('hero');
  const transitioningRef = useRef(false);
  const isMobileRef = useRef(false);
  const mobileActiveRef = useRef<PageId>('hero');
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const [navFade, setNavFade] = useState({ left: false, right: false });
  const mobileBusyRef = useRef(false);
  const celebratedRef = useRef<PageId>('hero');
  const curtainTimers = useRef<number[]>([]);

  /* Mirror latest state into refs for event handlers (no setState here) */
  useEffect(() => {
    currentRef.current = current;
    isMobileRef.current = isMobile;
    mobileActiveRef.current = mobileActive;
  });

  /* Breakpoint: matchMedia('(max-width:767px)'), carry section across */
  useEffect(() => {
    const mq = window.matchMedia('(max-width:767px)');
    const apply = (mobile: boolean) => {
      setIsMobile((prev) => {
        if (prev === mobile) return prev;
        if (!mobile) {
          // entering desktop: carry mobile section into switcher
          const carried = mobileActiveRef.current;
          currentRef.current = carried;
          celebratedRef.current = carried;
          setCurrent(carried);
        }
        return mobile;
      });
    };
    apply(mq.matches);
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener('change', onChange);
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  /* When switching to mobile, jump the strip to the current section */
  useEffect(() => {
    if (!mounted || !isMobile) return;
    celebratedRef.current = currentRef.current;
    document
      .getElementById(`mobsec-${currentRef.current}`)
      ?.scrollIntoView({ behavior: 'auto', inline: 'start', block: 'nearest' });
  }, [isMobile, mounted]);

  /* Desktop navigate: switch UNDER the opaque curtain (overlap fix) */
  const navigate = useCallback((targetName: string) => {
    const target = resolvePage(targetName);
    const diff = ORDER.indexOf(target) - ORDER.indexOf(currentRef.current);
    if (diff === 0 || transitioningRef.current) return;
    const nextDir = diff > 0 ? 1 : -1;
    transitioningRef.current = true;
    setDir(nextDir);
    setCurtain({ name: target, dir: nextDir, phase: 'cover' });
    window.setTimeout(() => {
      setCurrent(target);
      setCurtain({ name: target, dir: nextDir, phase: 'hold' });
    }, 150);
    window.setTimeout(() => {
      setCurtain({ name: target, dir: nextDir, phase: 'reveal' });
    }, 550);
    window.setTimeout(() => {
      setCurtain(null);
      transitioningRef.current = false;
    }, 700);
  }, []);

  const step = useCallback(
    (delta: 1 | -1) => {
      const idx = ORDER.indexOf(currentRef.current) + delta;
      if (idx < 0 || idx >= ORDER.length) return;
      navigate(ORDER[idx]);
    },
    [navigate],
  );

  /* Timed curtain steps, tracked so unmount can cancel them (no setState) */
  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      curtainTimers.current = curtainTimers.current.filter((t) => t !== id);
      fn();
    }, ms);
    curtainTimers.current.push(id);
  }, []);

  /* Clear timers + tween on unmount (cleanup only, no setState) */
  useEffect(
    () => () => {
      curtainTimers.current.forEach((t) => window.clearTimeout(t));
      curtainTimers.current = [];
      cancelMobileTween();
    },
    [],
  );

  /* Programmatic mobile nav: eased tween instead of native smooth */
  const scrollStripTo = useCallback((target: PageId) => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const left = stripSectionLeft(container, `mobsec-${target}`);
    if (left === null) return;
    // pre-sync so nothing reacts mid-tween
    mobileActiveRef.current = target;
    setMobileActive(target);
    tweenStripTo(container, left);
  }, []);

  /* Full curtain celebration on mobile — identical overlay to desktop.
     The strip glides UNDER the curtain during hold. */
  const celebrateMobile = useCallback(
    (target: PageId, holdMs: number) => {
      if (mobileBusyRef.current) return;
      const prev = celebratedRef.current;
      const diff = ORDER.indexOf(target) - ORDER.indexOf(prev);
      if (diff === 0) return;
      mobileBusyRef.current = true;
      const d = diff > 0 ? 1 : -1;
      setCurtain({ name: target, dir: d, phase: 'cover' });
      later(() => {
        setCurtain({ name: target, dir: d, phase: 'hold' });
        scrollStripTo(target);
      }, CURTAIN_COVER_MS);
      later(() => {
        setCurtain({ name: target, dir: d, phase: 'reveal' });
      }, CURTAIN_COVER_MS + holdMs);
      later(
        () => {
          setCurtain(null);
          mobileBusyRef.current = false;
          celebratedRef.current = target;
        },
        CURTAIN_COVER_MS + holdMs + MOBILE_REVEAL_MS,
      );
    },
    [later, scrollStripTo],
  );

  /* Tap nav (navbar / dots / arrows / keys): curtain + tween under reveal */
  const mobileTapNav = useCallback(
    (target: PageId) => {
      if (mobileBusyRef.current || !isMobileRef.current) return;
      if (mobileActiveRef.current === target && celebratedRef.current === target) return;
      celebrateMobile(target, MOBILE_HOLD_TAP_MS);
    },
    [celebrateMobile],
  );

  /* Keyboard: arrows navigate (no modals) */
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => {
      if (isMobileRef.current) {
        const idx = ORDER.indexOf(mobileActiveRef.current);
        if (e.key === 'ArrowRight' && idx < ORDER.length - 1) {
          mobileTapNav(ORDER[idx + 1]);
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          mobileTapNav(ORDER[idx - 1]);
        }
        return;
      }
      if (transitioningRef.current) return;
      if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, step, mobileTapNav]);

  /* Entrance micro-animations (not scroll-linked) */
  useEffect(() => {
    if (!mounted) return;
    const scope = isMobile ? '#mobile-scroll-x' : `#section-${currentRef.current}`;
    animate(`${scope} [data-enter]`, {
      opacity: [0, 1],
      x: [50, 0],
      duration: 500,
      delay: stagger(50),
    });
  }, [mounted, isMobile, current, mountedSections]);

  /* Curtain handwriting: stroke draw of section name */
  useEffect(() => {
    if (curtain?.phase === 'hold') {
      animate('.curtain-name-stroke', {
        strokeDashoffset: [400, 0],
        duration: 400,
        ease: 'outQuart',
      });
    }
  }, [curtain]);

  const go = useCallback(
    (target: string) => {
      if (isMobileRef.current) {
        mobileTapNav(resolvePage(target));
      } else {
        navigate(target);
      }
    },
    [navigate, mobileTapNav],
  );

  const active: PageId = isMobile ? mobileActive : current;

  /* Navbar affordance: edge fades show there is more to scroll.
     Updated from the scroll event (handler setState is fine). */
  useEffect(() => {
    if (!mounted) return;
    const el = navRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setNavFade({
        left: el.scrollLeft > 4,
        right: el.scrollLeft < max - 4,
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [mounted]);

  /* Keep the active chip visible: center it whenever the page changes,
     so the navbar never looks stuck on Home. DOM-only, no setState. */
  useEffect(() => {
    if (!mounted) return;
    navRef.current
      ?.querySelector<HTMLElement>('[data-active="true"]')
      ?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [mounted, active, isMobile]);

  if (!mounted) {
    return (
      <main className="bg-vee-beige relative h-screen w-screen overflow-hidden">
        <div className="flex h-full items-center justify-center">
          <p className="font-en text-vee-green">loading vee…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-vee-beige relative h-screen w-screen overflow-hidden" style={{ touchAction: 'pan-x' }}>
      {/* Navbar z-50 above scroll container: 7 scrollable chips */}
      <nav
        ref={navRef}
        className="bg-vee-green absolute top-4 left-1/2 z-50 flex max-w-[94vw] -translate-x-1/2 gap-1.5 overflow-x-auto rounded-full px-3 py-2 shadow-lg [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none' }}
      >
        {navFade.left && (
          <span
            aria-hidden
            className="from-vee-green pointer-events-none absolute inset-y-2 left-2 z-10 w-7 rounded-full bg-gradient-to-r to-transparent"
          />
        )}
        {navFade.right && (
          <span
            aria-hidden
            className="from-vee-green pointer-events-none absolute inset-y-2 right-2 z-10 w-7 rounded-full bg-gradient-to-l to-transparent"
          />
        )}
        {PAGES.map((p) => (
          <button
            key={p.id}
            data-active={active === p.id}
            onClick={() => go(p.id)}
            className="font-en shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-opacity"
            style={{
              background: active === p.id ? '#E9DCC3' : 'transparent',
              color: active === p.id ? '#273C33' : '#E9DCC3',
              opacity: active === p.id ? 1 : 0.65,
            }}
          >
            {p.en}
          </button>
        ))}
      </nav>

      {/* Dots progress (both modes) */}
      <div className="absolute bottom-6 left-1/2 z-50 flex -translate-x-1/2 gap-2">
        {PAGES.map((p) => (
          <button
            key={p.id}
            aria-label={`go to ${p.en}`}
            onClick={() => go(p.id)}
            className="bg-vee-beige h-2 rounded-full transition-all"
            style={{
              width: active === p.id ? 28 : 8,
              opacity: active === p.id ? 1 : 0.45,
            }}
          />
        ))}
      </div>

      {/* Desktop arrows */}
      {!isMobile && (
        <>
          <button
            aria-label="previous section"
            onClick={() => step(-1)}
            className="bg-vee-beige text-vee-green absolute top-1/2 left-3 z-50 h-11 w-11 -translate-y-1/2 rounded-full text-xl font-bold shadow-lg"
          >
            ←
          </button>
          <button
            aria-label="next section"
            onClick={() => step(1)}
            className="bg-vee-beige text-vee-green absolute top-1/2 right-3 z-50 h-11 w-11 -translate-y-1/2 rounded-full text-xl font-bold shadow-lg"
          >
            →
          </button>
        </>
      )}

      {isMobile ? (
        /* MOBILE: locked strip — pages change ONLY via tap */
        <div
          id="mobile-scroll-x"
          ref={mobileScrollRef}
          className="absolute inset-0 isolate h-full w-full overflow-x-hidden overflow-y-hidden"
          style={{ display: 'flex', flexDirection: 'row' }}
        >
          {PAGES.map((p) => (
            <section
              key={p.id}
              id={`mobsec-${p.id}`}
              className="bg-vee-beige relative h-full w-screen min-w-[100vw] shrink-0"
            >
              {p.id === 'hero' ? <HeroPage go={go} /> : <PageBody page={p.id} />}
            </section>
          ))}
        </div>
      ) : (
        /* DESKTOP: full-page switcher */
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={current}
            id={`section-${current}`}
            custom={dir}
            variants={sectionVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={sectionTransition}
            className="custom-scrollbar-x bg-vee-beige absolute inset-0 isolate h-full w-full overflow-x-auto overflow-y-hidden"
          >
            {current === 'hero' ? <HeroPage go={go} /> : <PageBody page={current} />}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Curtain overlay, portaled to body, z-1000 */}
      {curtain &&
        createPortal(
          <div className="pointer-events-none fixed inset-0 z-[1000]">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: curtain.phase === 'reveal' ? '0%' : '100%' }}
              transition={
                curtain.phase === 'cover'
                  ? { duration: 0.15, ease: 'easeOut' }
                  : { duration: 0.15, ease: 'easeIn' }
              }
              className="bg-vee-green absolute top-0 h-full"
              style={{
                ...(curtain.dir > 0 ? { right: 0 } : { left: 0 }),
                backdropFilter: 'blur(40px)',
                WebkitBackdropFilter: 'blur(40px)',
              }}
            />
            {curtain.phase === 'hold' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 400 120" className="h-28 w-72">
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="52"
                    fontStyle="italic"
                    fill="none"
                    stroke="#E9DCC3"
                    strokeWidth="1.5"
                    className="curtain-name-stroke"
                    style={{ strokeDasharray: 400, strokeDashoffset: 400 }}
                  >
                    {labelOf(curtain.name)}
                  </text>
                </svg>
              </div>
            )}
          </div>,
          document.body,
        )}
    </main>
  );
}
