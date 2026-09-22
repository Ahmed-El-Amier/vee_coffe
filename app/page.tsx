'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { animate, stagger } from 'animejs';

/* ------------------------------------------------------------------ */
/* TEST ONLY — throwaway prototype of the horizontal paging system.    */
/* 3 pages: home / stack / projects (+ view_link alias of home).       */
/* TAP-ONLY navigation (navbar / dots / arrows / keys) on all screens: */
/* no wheel-edge switching, no swipe switching — kills scroll lag.     */
/* Desktop (>=768px): full-page switcher. Mobile (<768px): locked      */
/* strip, pages change only via eased programmatic tween.              */
/* ------------------------------------------------------------------ */

const SECTIONS = ['home', 'stack', 'projects'] as const;
type Section = (typeof SECTIONS)[number];

const ALIAS: Record<string, Section> = { view_link: 'home' };

function resolveSection(name: string): Section {
  if ((SECTIONS as readonly string[]).includes(name)) return name as Section;
  return ALIAS[name] ?? 'home';
}

const TAP_SCROLL_MS = 950;
/* Mobile gets the SAME full-screen curtain as desktop (no more top pill):
   tap nav holds long enough to read, swipe celebrates only once settled. */
const CURTAIN_COVER_MS = 150;
const MOBILE_HOLD_TAP_MS = 900;
const MOBILE_REVEAL_MS = 200;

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

const sectionVariants = {
  enter: (dir: number) =>
    dir !== 0
      ? { x: dir > 0 ? '100vw' : '-100vw', y: 0, opacity: 1, scale: 0.95 }
      : {},
  center: { x: 0, y: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir < 0 ? '100vw' : '-100vw' }),
};

const sectionTransition = { x: { type: 'spring' as const, stiffness: 300, damping: 30 } };

type Curtain = { name: Section; dir: number; phase: 'cover' | 'hold' | 'reveal' } | null;

const PANEL_BG: Record<Section, string> = {
  home: '#E9DCC3',
  stack: '#273C33',
  projects: '#DED2B8',
};

function TestCards({ seed, dark }: { seed: string; dark?: boolean }) {
  return (
    <div className="flex h-full items-center gap-6 px-[8vw]" style={{ width: '250vw' }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          data-enter
          className="flex h-[46vh] w-[52vw] max-w-[420px] shrink-0 flex-col justify-between rounded-3xl p-6 sm:w-[300px]"
          style={{
            background: dark ? '#E9DCC3' : '#273C33',
            color: dark ? '#273C33' : '#E9DCC3',
          }}
        >
          <span className="text-sm opacity-70">TEST card</span>
          <span className="text-3xl font-bold">
            {seed} · {i}
          </span>
          <span className="text-sm opacity-70">swipe inside to browse →</span>
        </div>
      ))}
    </div>
  );
}

export default function HorizontalScrollTest() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [current, setCurrent] = useState<Section>('home');
  const [dir, setDir] = useState(0);
  const [curtain, setCurtain] = useState<Curtain>(null);
  const [mobileActive, setMobileActive] = useState<Section>('home');
  const [mountedSections] = useState<Section[]>([...SECTIONS]);

  const currentRef = useRef<Section>('home');
  const transitioningRef = useRef(false);
  const isMobileRef = useRef(false);
  const mobileActiveRef = useRef<Section>('home');
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileBusyRef = useRef(false);
  const celebratedRef = useRef<Section>('home');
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
          // entering desktop: carry mobile spy section into switcher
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

  const navigate = useCallback((targetName: string) => {
    const target = resolveSection(targetName);
    const order = SECTIONS as readonly string[];
    const diff = order.indexOf(target) - order.indexOf(currentRef.current);
    if (diff === 0 || transitioningRef.current) return;
    const nextDir = diff > 0 ? 1 : -1;
    transitioningRef.current = true;
    setDir(nextDir);
    // cover, then switch page UNDER the opaque curtain so the spring
    // slide runs during hold (not after) — reveal shows an arrived page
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
      const order = SECTIONS as readonly string[];
      const idx = order.indexOf(currentRef.current) + delta;
      if (idx < 0 || idx >= order.length) return;
      navigate(order[idx]);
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
  const scrollStripTo = useCallback((target: Section) => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const left = stripSectionLeft(container, `mobsec-${target}`);
    if (left === null) return;
    // pre-sync so the spy doesn't react mid-tween
    mobileActiveRef.current = target;
    setMobileActive(target);
    tweenStripTo(container, left);
  }, []);

  /* Full curtain celebration on mobile — identical overlay to desktop */
  const celebrateMobile = useCallback(
    (target: Section, holdMs: number, withTween: boolean) => {
      if (mobileBusyRef.current) return;
      const order = SECTIONS as readonly string[];
      const prev = celebratedRef.current;
      const diff = order.indexOf(target) - order.indexOf(prev);
      if (diff === 0) return;
      mobileBusyRef.current = true;
      const d = diff > 0 ? 1 : -1;
      // cover, then glide the strip UNDER the opaque curtain during hold —
      // reveal shows the arrived page, nothing moves after the animation
      setCurtain({ name: target, dir: d, phase: 'cover' });
      later(
        () => {
          setCurtain({ name: target, dir: d, phase: 'hold' });
          if (withTween) scrollStripTo(target);
        },
        CURTAIN_COVER_MS,
      );
      later(
        () => {
          setCurtain({ name: target, dir: d, phase: 'reveal' });
        },
        CURTAIN_COVER_MS + holdMs,
      );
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
    (target: Section) => {
      if (mobileBusyRef.current || !isMobileRef.current) return;
      if (mobileActiveRef.current === target && celebratedRef.current === target) return;
      celebrateMobile(target, MOBILE_HOLD_TAP_MS, true);
    },
    [celebrateMobile],
  );

  /* Keyboard: arrows navigate (no modals in test) */
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e: KeyboardEvent) => {
      if (isMobileRef.current) {
        const order = SECTIONS as readonly string[];
        const idx = order.indexOf(mobileActiveRef.current);
        if (e.key === 'ArrowRight' && idx < order.length - 1) {
          mobileTapNav(order[idx + 1] as Section);
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          mobileTapNav(order[idx - 1] as Section);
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
        mobileTapNav(resolveSection(target));
      } else {
        navigate(target);
      }
    },
    [navigate, mobileTapNav],
  );

  const active: Section = isMobile ? mobileActive : current;

  if (!mounted) {
    return (
      <main className="relative h-screen w-screen overflow-hidden">
        <div className="flex h-full items-center justify-center">
          <p>loading test…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden" style={{ touchAction: 'pan-x' }}>
      {/* Navbar z-50 above scroll container */}
      <nav className="absolute top-4 left-1/2 z-50 flex -translate-x-1/2 gap-2 rounded-full px-3 py-2 shadow-lg" style={{ background: '#273C33' }}>
        {SECTIONS.map((s) => (
          <button
            key={s}
            onClick={() => go(s)}
            className="rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition-opacity"
            style={{
              background: active === s ? '#E9DCC3' : 'transparent',
              color: active === s ? '#273C33' : '#E9DCC3',
              opacity: active === s ? 1 : 0.65,
            }}
          >
            {s}
          </button>
        ))}
      </nav>

      {/* Dots progress (both modes) */}
      <div className="absolute bottom-16 left-1/2 z-50 flex -translate-x-1/2 gap-2">
        {SECTIONS.map((s) => (
          <button
            key={s}
            aria-label={`go to ${s}`}
            onClick={() => go(s)}
            className="h-2 rounded-full transition-all"
            style={{
              width: active === s ? 28 : 8,
              background: active === s ? '#E9DCC3' : 'rgba(233,220,195,.4)',
            }}
          />
        ))}
      </div>

      {/* Mode badge */}
      <div
        className="absolute bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-mono"
        style={{ background: 'rgba(39,60,51,.85)', color: '#E9DCC3' }}
      >
        TEST · {isMobile ? 'mobile: tap navbar/dots to move' : 'desktop: click navbar/arrows/dots — no scroll nav'} · {active} {isMobile ? `(${SECTIONS.indexOf(active) + 1}/3)` : ''}
      </div>

      {/* Desktop arrows */}
      {!isMobile && (
        <>
          <button
            aria-label="previous section"
            onClick={() => step(-1)}
            className="absolute top-1/2 left-3 z-50 h-11 w-11 -translate-y-1/2 rounded-full text-xl font-bold shadow-lg"
            style={{ background: '#E9DCC3', color: '#273C33' }}
          >
            ←
          </button>
          <button
            aria-label="next section"
            onClick={() => step(1)}
            className="absolute top-1/2 right-3 z-50 h-11 w-11 -translate-y-1/2 rounded-full text-xl font-bold shadow-lg"
            style={{ background: '#E9DCC3', color: '#273C33' }}
          >
            →
          </button>
        </>
      )}

      {isMobile ? (
        /* MOBILE: locked strip — pages change ONLY via tap (navbar/dots/keys) */
        <div
          id="mobile-scroll-x"
          ref={mobileScrollRef}
          className="absolute inset-0 isolate h-full w-full overflow-x-hidden overflow-y-hidden"
          style={{ display: 'flex', flexDirection: 'row' }}
        >
          {SECTIONS.map((s) => (
            <section
              key={s}
              id={`mobsec-${s}`}
              className="relative h-full w-screen min-w-[100vw] shrink-0"
              style={{ background: PANEL_BG[s] }}
            >
              {mountedSections.includes(s) ? (
                <div className="flex h-full flex-col pt-20 pb-14">
                  <h1 data-enter className="px-[8vw] text-4xl font-black capitalize" style={{ color: s === 'stack' ? '#E9DCC3' : '#273C33' }}>
                    {s} <span className="text-base font-normal opacity-60">({SECTIONS.indexOf(s) + 1}/3 test)</span>
                  </h1>
                  <div className="custom-scrollbar-x min-h-0 flex-1 overflow-x-auto overflow-y-hidden">
                    <TestCards seed={s} dark={s === 'stack'} />
                  </div>
                </div>
              ) : null}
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
            className="custom-scrollbar-x absolute inset-0 isolate h-full w-full overflow-x-auto overflow-y-hidden"
            style={{ background: PANEL_BG[current] }}
          >
            <div className="flex h-full flex-col pt-20 pb-14">
              <h1 data-enter className="px-[8vw] text-5xl font-black capitalize" style={{ color: current === 'stack' ? '#E9DCC3' : '#273C33' }}>
                {current} <span className="text-lg font-normal opacity-60">(test page — move with navbar / arrows / dots only)</span>
              </h1>
              <div className="min-h-0 flex-1">
                <TestCards seed={current} dark={current === 'stack'} />
              </div>
            </div>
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
              className="absolute top-0 h-full"
              style={{
                ...(curtain.dir > 0 ? { right: 0 } : { left: 0 }),
                background: '#273C33',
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
                    {curtain.name}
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
