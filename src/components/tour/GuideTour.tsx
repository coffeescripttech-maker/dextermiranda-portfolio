"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { tour, type TourAnchor, type TourStep } from "@/data/tour";

const SEEN_KEY = "guideTourSeen";
const PROMPT_KEY = "guideTourPrompt";

/** Lucide `mouse-pointer-2` outline, drawn twice for an ink fill with a white rim. */
const POINTER_PATH =
  "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.657 6.126a.5.5 0 0 1-.947.063z";

type Point = { x: number; y: number };

interface Move {
  from: Point;
  to: () => Point;
  t0: number;
  dur: number;
  skew: number;
  nx: number;
  ny: number;
  b1: number;
  b2: number;
  done: () => void;
}

interface BubbleLayout {
  parts: string[];
  chars: HTMLSpanElement[];
  boxes: { right: number; top: number; bottom: number }[];
  width: number;
  height: number;
}

interface Waiter {
  at: number;
  done: () => void;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);
const rand = (min: number, max: number) => min + Math.random() * (max - min);

function storeGet(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeSet(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the tour still works for this page view.
  }
}

/**
 * A cursor that gives a short guided tour of the home page.
 * Desktop only (hover, fine pointer, no reduced motion). First visit in a browser
 * session gets a short question; later visits get a small replay pill.
 * `?tour` starts the tour straight away.
 */
export function GuideTour() {
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const askRef = useRef<HTMLDivElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const root = cursorRef.current!;
    const ask = askRef.current!;
    const prompt = promptRef.current!;
    if (!root || !ask || !prompt) return;

    const desktop = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!desktop.matches) return;

    const tag = root.querySelector<HTMLElement>(".gt-tag")!;
    const name = root.querySelector<HTMLElement>(".gt-name")!;
    const clip = root.querySelector<HTMLElement>(".gt-clip")!;
    const inner = root.querySelector<HTMLElement>("[data-gt-text]")!;
    const measure = root.querySelector<HTMLElement>("[data-gt-measure]")!;
    const caret = root.querySelector<HTMLElement>(".gt-caret")!;
    const sidebar = document.querySelector<HTMLElement>('[data-guide="sidebar"]');
    const yes = ask.querySelector<HTMLButtonElement>("[data-gt-yes]")!;
    const no = ask.querySelector<HTMLButtonElement>("[data-gt-no]")!;
    const replay = prompt.querySelector<HTMLButtonElement>("[data-gt-replay]")!;
    const dismiss = prompt.querySelector<HTMLButtonElement>("[data-gt-dismiss]")!;
    if (
      !tag ||
      !name ||
      !clip ||
      !inner ||
      !measure ||
      !caret ||
      !yes ||
      !no ||
      !replay ||
      !dismiss
    ) {
      return;
    }

    const hooks = (key: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(`[data-guide="${key}"]`));

    // Clock, spring, and state for one guide cursor.
    const goal: Point = { x: 0, y: 0 };
    const shown = { x: 0, y: 0, vx: 0, vy: 0 };
    const SPRING = 190;
    const DAMPING = 2 * Math.sqrt(SPRING) * 0.82;
    const waiters: Waiter[] = [];

    let clock = 0;
    let last = 0;
    let running = false;
    let away = false;
    let disposed = false;
    let tourToken = 0;
    let move: Move | null = null;
    let rest: (() => Point) | null = null;
    let hovered: HTMLElement | null = null;
    let typing = false;
    let tremor = 1;
    let rafId = 0;
    let askTimer = 0;
    let lastFocused: HTMLElement | null = null;

    const alive = (token: number) => !disposed && token === tourToken;

    function frame(now: number) {
      if (!running) return;
      const dt = Math.min(now - last, 50);
      last = now;

      const nowAway = !desktop.matches;
      if (nowAway !== away) {
        away = nowAway;
        root!.classList.toggle("is-away", away);
      }

      if (!away) {
        clock += dt;

        if (move) {
          const p = Math.min((clock - move.t0) / move.dur, 1);
          const u = Math.pow(p, move.skew); // quick launch, long settle
          const e = u * u * u * (u * (u * 6 - 15) + 10); // minimum-jerk, like a hand
          const to = move.to();
          // Bowed (sometimes S-shaped) path, so the cursor never travels in a straight line.
          const side =
            3 * (1 - e) * (1 - e) * e * move.b1 + 3 * (1 - e) * e * e * move.b2;
          goal.x = move.from.x + (to.x - move.from.x) * e + move.nx * side;
          goal.y = move.from.y + (to.y - move.from.y) * e + move.ny * side;
          if (p === 1) {
            const done = move.done;
            rest = move.to;
            move = null;
            done();
          }
        } else if (rest) {
          const to = rest(); // stay pinned to the target while the page scrolls
          goal.x = to.x;
          goal.y = to.y;
        }

        const hops = Math.ceil(dt / 12);
        const h = dt / hops / 1000;
        for (let i = 0; i < hops; i++) {
          shown.vx += (SPRING * (goal.x - shown.x) - DAMPING * shown.vx) * h;
          shown.vy += (SPRING * (goal.y - shown.y) - DAMPING * shown.vy) * h;
          shown.x += shown.vx * h;
          shown.y += shown.vy * h;
        }

        // A resting hand is never perfectly still, but it holds steady to type.
        tremor += ((typing ? 0 : 1) - tremor) * Math.min(dt / 280, 1);
        const x =
          shown.x +
          (Math.sin(clock / 830 + 1.3) * 1.5 +
            Math.sin(clock / 310 + 4.1) * 0.6 +
            Math.sin(clock / 127) * 0.22) *
            tremor;
        const y =
          shown.y +
          (Math.cos(clock / 1010 + 0.4) * 1.3 +
            Math.sin(clock / 370 + 2.2) * 0.55 +
            Math.cos(clock / 141 + 5) * 0.2) *
            tremor;
        root!.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;

        for (let i = waiters.length - 1; i >= 0; i--) {
          if (waiters[i].at <= clock) waiters.splice(i, 1)[0].done();
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    function sleep(ms: number) {
      return new Promise<void>((done) => {
        if (disposed) {
          done();
          return;
        }
        waiters.push({ at: clock + ms, done });
      });
    }

    function glide(to: () => Point, dur: number) {
      return new Promise<void>((done) => {
        const from = { x: goal.x, y: goal.y };
        const target = to();
        const dx = target.x - from.x;
        const dy = target.y - from.y;
        const dist = Math.hypot(dx, dy) || 1;
        const b1 = Math.min(dist * rand(0.08, 0.28), 64) * (Math.random() < 0.5 ? -1 : 1);
        const b2 = Math.random() < 0.3 ? -b1 * rand(0.3, 0.8) : b1 * rand(0.4, 1.1);
        move = {
          from,
          to,
          t0: clock,
          dur,
          skew: rand(0.72, 0.94),
          nx: -dy / dist,
          ny: dx / dist,
          b1,
          b2,
          done,
        };
      });
    }

    // A human reach: lands a few pixels off, and on longer trips overshoots or stops
    // short before a small corrective nudge.
    async function moveTo(
      to: () => Point,
      token: number,
      opts: { direct?: boolean; dur?: number } = {},
    ) {
      const off = { x: rand(-2.5, 2.5), y: rand(-1.5, 1.5) };
      const aim = opts.direct
        ? to
        : () => {
            const t = to();
            return { x: t.x + off.x, y: t.y + off.y };
          };
      const target = aim();
      const dx = target.x - goal.x;
      const dy = target.y - goal.y;
      const dist = Math.hypot(dx, dy) || 1;
      const dur =
        (opts.dur ?? clamp(210 + Math.sqrt(dist) * 25, 330, 1000)) * rand(0.88, 1.15);
      const roll = Math.random();
      if (opts.direct || dist < 160 || roll > 0.65) {
        await glide(aim, dur);
        return;
      }

      const miss = clamp(dist * rand(0.025, 0.06), 5, 22) * (roll < 0.4 ? 1 : -1);
      const drift = rand(-0.5, 0.5) * miss;
      const ox = (dx / dist) * miss - (dy / dist) * drift;
      const oy = (dy / dist) * miss + (dx / dist) * drift;
      await glide(
        () => {
          const t = aim();
          return { x: t.x + ox, y: t.y + oy };
        },
        dur,
      );
      if (!alive(token)) return;
      await sleep(rand(40, 110));
      if (!alive(token)) return;
      await glide(aim, rand(140, 230));
    }

    // ── Targets ──
    function visible(el: HTMLElement): boolean {
      const r = el.getBoundingClientRect();
      if (!r.width || r.top < 0 || r.bottom > window.innerHeight) return false;
      const scroller = el.closest<HTMLElement>(".overflow-y-auto");
      if (!scroller) return true;
      const s = scroller.getBoundingClientRect();
      return r.top >= s.top && r.bottom <= s.bottom;
    }

    function anchor(el: HTMLElement, at: TourAnchor | undefined): () => Point {
      return () => {
        const r = el.getBoundingClientRect();
        if (at === "above") return { x: r.left + 6, y: r.top - 24 };
        if (at === "below") return { x: r.left + r.width / 2, y: r.bottom + 2 };
        return { x: r.right + 5, y: r.top + r.height / 2 };
      };
    }

    function openSpace(fx: number, fy: number): () => Point {
      const left = sidebar ? sidebar.getBoundingClientRect().right : 0;
      const point = {
        x: left + (window.innerWidth - left) * fx,
        y: window.innerHeight * fy,
      };
      return () => point;
    }

    function setHover(el: HTMLElement | null) {
      if (hovered) hovered.classList.remove("gt-hover");
      hovered = el ?? null;
      if (hovered) hovered.classList.add("gt-hover");
    }

    // ── Speech bubble ──
    // Lay the whole line out hidden first, so the bubble can grow while typing
    // without words jumping between lines.
    function compose(text: string): BubbleLayout {
      const parts = Array.from(text);
      const chars = parts.map((part) => {
        const span = document.createElement("span");
        span.className = "gt-ch";
        span.textContent = part;
        return span;
      });
      measure.replaceChildren(...chars);
      const boxes = chars.map((span) => ({
        right: span.offsetLeft + span.offsetWidth,
        top: span.offsetTop,
        bottom: span.offsetTop + span.offsetHeight,
      }));
      return {
        parts,
        chars,
        boxes,
        width: Math.ceil(measure.getBoundingClientRect().width),
        height: measure.offsetHeight,
      };
    }

    // Flip the bubble above / left of the arrow when it would run off screen.
    function place(point: Point, layout: BubbleLayout, prefer: TourAnchor | null) {
      const w = Math.max(name.offsetWidth, layout.width) + 22;
      const h = name.offsetHeight + layout.height + 10;
      const fitsBelow = point.y + 19 + h + 10 <= window.innerHeight;
      const fitsAbove = point.y - h - 10 >= 0;
      root!.classList.toggle("is-up", fitsAbove && (prefer === "above" || !fitsBelow));
      root!.classList.toggle("is-left", point.x + 16 + w + 10 > window.innerWidth);
    }

    async function type(layout: BubbleLayout, token: number) {
      inner.style.width = `${layout.width}px`;
      inner.replaceChildren(...layout.chars, caret);
      tag.classList.add("is-talking", "is-typing");
      typing = true;
      const pace = rand(0.85, 1.25);
      let width = 0;
      for (let i = 0; i < layout.chars.length; i++) {
        const box = layout.boxes[i];
        const part = layout.parts[i];
        layout.chars[i].classList.add("is-on");
        width = Math.max(width, box.right);
        clip.style.width = `${Math.ceil(width) + 2}px`;
        clip.style.height = `${box.bottom}px`;
        caret.style.transform = `translate(${box.right}px, ${box.top}px)`;
        let wait = rand(7, 20) * pace;
        if (/[.!?]/.test(part)) wait = rand(80, 150);
        else if (/[,:]/.test(part)) wait = rand(45, 90);
        else if (part === " " && Math.random() < 0.12) wait += rand(60, 150);
        else if (Math.random() < 0.07) wait += rand(30, 80);
        await sleep(wait);
        if (!alive(token)) return;
      }
      typing = false;
      tag.classList.remove("is-typing");
    }

    function hush() {
      clip.style.width = "0px";
      clip.style.height = "0px";
      tag.classList.remove("is-talking", "is-typing");
      typing = false;
    }

    async function say(step: TourStep, token: number) {
      const all = step.target ? hooks(step.target) : [];

      if (step.reveal && all[0] && !visible(all[0])) {
        all[0].scrollIntoView({ behavior: "smooth", block: "center" });
        await sleep(750);
        if (!alive(token)) return;
      }

      const els = all.filter(visible);
      if (!els.length && !step.free) return;

      const point = els.length
        ? anchor(els[0], step.at)
        : openSpace(rand(0.44, 0.56), rand(0.4, 0.5));
      const layout = compose(step.text);

      hush();
      place(point(), layout, els.length ? (step.at ?? "right") : null);
      setHover(els[0] ?? null);

      await moveTo(point, token);
      if (!alive(token)) return;
      await sleep(rand(60, 140));
      if (!alive(token)) return;
      await type(layout, token);
      if (!alive(token)) return;

      await sleep((850 + layout.chars.length * 20) * rand(0.95, 1.15));
      if (!alive(token)) return;
      setHover(null);
    }

    // ── Replay pill ──
    function showPrompt() {
      if (storeGet(PROMPT_KEY) !== "off") prompt!.classList.add("is-on");
    }

    function start() {
      if (running) return;
      running = true;
      const token = ++tourToken;
      move = null;
      rest = null;
      goal.x = shown.x = window.innerWidth + 40;
      goal.y = shown.y = window.innerHeight * rand(0.5, 0.7);
      shown.vx = shown.vy = 0;
      root!.classList.remove("is-up", "is-left");
      root!.style.transform = `translate3d(${goal.x}px, ${goal.y}px, 0)`;
      rafId = requestAnimationFrame((now) => {
        last = now;
        frame(now);
      });
      void run(token);
    }

    function release() {
      if (move) {
        const { done } = move;
        move = null;
        done();
      }
      while (waiters.length) waiters.pop()?.done();
    }

    // Stop the running tour (Esc, leaving desktop width, unmount) and show the pill.
    function endTour() {
      if (!running) return;
      tourToken++;
      running = false;
      cancelAnimationFrame(rafId);
      rest = null;
      setHover(null);
      hush();
      release();
      root!.classList.remove("is-here", "is-up", "is-left");
      showPrompt();
    }

    async function run(token: number) {
      await sleep(500);
      if (!alive(token)) return;
      root!.classList.add("is-here");
      storeSet(SEEN_KEY, "1");

      for (const step of tour.steps) {
        if (!alive(token)) return;
        await say(step, token);
      }
      if (!alive(token)) return;

      // Tour over: the cursor drifts off the right edge of the screen.
      hush();
      await sleep(rand(300, 500));
      if (!alive(token)) return;
      const exit = {
        x: window.innerWidth + 90,
        y: window.innerHeight * rand(0.18, 0.42),
      };
      await moveTo(() => exit, token, { direct: true });
      root!.classList.remove("is-here");
      await sleep(500);
      if (!alive(token)) return;
      running = false;
      showPrompt();
    }

    // ── First visit: a centred card asks before touring ──
    function askFirst() {
      askTimer = window.setTimeout(() => {
        if (disposed) return;
        lastFocused =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        ask!.classList.add("is-on");
        yes!.focus({ preventScroll: true });
      }, 900);
    }

    function closeAsk(accepted: boolean) {
      if (!ask!.classList.contains("is-on")) return;
      ask!.classList.remove("is-on");
      if (accepted) {
        start();
        return;
      }
      // Turning down the offer counts as seen: do not ask again this session.
      storeSet(SEEN_KEY, "1");
      storeSet(PROMPT_KEY, "off");
      if (lastFocused && lastFocused !== document.body && document.contains(lastFocused)) {
        lastFocused.focus({ preventScroll: true });
      }
    }

    const onYes = () => closeAsk(true);
    const onNo = () => closeAsk(false);
    const onAskBackdrop = (event: MouseEvent) => {
      if (event.target === ask) closeAsk(false);
    };
    const onReplay = () => {
      prompt!.classList.remove("is-on");
      start();
    };
    const onDismiss = () => {
      prompt!.classList.remove("is-on");
      storeSet(PROMPT_KEY, "off");
    };

    function onKeyDown(event: KeyboardEvent) {
      if (ask!.classList.contains("is-on")) {
        if (event.key === "Escape") {
          closeAsk(false);
        } else if (event.key === "Tab") {
          event.preventDefault();
          (document.activeElement === yes ? no! : yes!).focus();
        }
        return;
      }
      if (event.key === "Escape" && running) endTour();
    }

    function onMediaChange() {
      if (desktop.matches) return;
      if (ask!.classList.contains("is-on")) closeAsk(false);
      if (running) endTour();
      prompt!.classList.remove("is-on");
    }

    yes!.addEventListener("click", onYes);
    no!.addEventListener("click", onNo);
    ask!.addEventListener("click", onAskBackdrop);
    replay!.addEventListener("click", onReplay);
    dismiss!.addEventListener("click", onDismiss);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onMediaChange);

    // `?tour` plays straight away. Otherwise a first visit in this browser session
    // is asked; after that the replay pill is shown.
    if (new URLSearchParams(window.location.search).has("tour")) start();
    else if (storeGet(SEEN_KEY) !== "1") askFirst();
    else showPrompt();

    return () => {
      disposed = true;
      tourToken++;
      running = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(askTimer);
      rest = null;
      setHover(null);
      release();
      root!.classList.remove("is-here", "is-away", "is-up", "is-left");
      tag!.classList.remove("is-talking", "is-typing");
      ask!.classList.remove("is-on");
      prompt!.classList.remove("is-on");
      yes!.removeEventListener("click", onYes);
      no!.removeEventListener("click", onNo);
      ask!.removeEventListener("click", onAskBackdrop);
      replay!.removeEventListener("click", onReplay);
      dismiss!.removeEventListener("click", onDismiss);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onMediaChange);
    };
  }, [pathname]);

  return (
    <>
      <div ref={cursorRef} className="gt-cursor" aria-hidden="true">
        <svg className="gt-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path className="gt-rim" d={POINTER_PATH} />
          <path className="gt-body" d={POINTER_PATH} />
        </svg>
        <div className="gt-tag">
          <span className="gt-name">{tour.name}</span>
          <div className="gt-clip">
            <div className="gt-text" data-gt-text>
              <span className="gt-caret" />
            </div>
          </div>
          <div className="gt-text gt-measure" data-gt-measure aria-hidden="true" />
        </div>
      </div>

      <div
        ref={askRef}
        className="gt-ask"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-ask-title"
        aria-describedby="guide-ask-text"
      >
        <div className="gt-ask-card">
          <span className="gt-ask-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={POINTER_PATH}
                fill="currentColor"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinejoin="round"
                transform="translate(-0.5 -0.5)"
              />
            </svg>
          </span>
          <h2 id="guide-ask-title" className="gt-ask-title">
            {tour.ask.title}
          </h2>
          <p id="guide-ask-text" className="gt-ask-text">
            {tour.ask.body}
          </p>
          <div className="gt-ask-actions">
            <button type="button" className="gt-ask-yes" data-gt-yes>
              {tour.ask.accept}
            </button>
            <button type="button" className="gt-ask-no" data-gt-no>
              {tour.ask.decline}
            </button>
          </div>
        </div>
      </div>

      <div ref={promptRef} className="gt-prompt">
        <button type="button" className="gt-replay" data-gt-replay>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M13 8a5 5 0 11-1.6-3.7M13 2.5v2.6h-2.6"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {tour.replay}
        </button>
        <button type="button" className="gt-dismiss" data-gt-dismiss aria-label={tour.dismiss}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </>
  );
}
