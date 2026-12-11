"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export interface TaxiStep {
  id?: string;
  step?: string;
  company: string;
  role: string;
  duration?: string;
  description: string;
  logo?: string;
}

export interface TaxiingJetStepsProps {
  id?: string;
  label?: string;
  titleLine1?: string;
  titleLine2?: string;
  titleAccent?: string;
  accentColor?: string;
  steps: TaxiStep[];
}

/* One requestAnimationFrame loop for active scenes. */
type Scene = {
  read?: () => void;
  write: (now: number, dt: number) => boolean;
  onActive?: (active: boolean) => void;
};

type Entry = { scene: Scene; active: boolean };
const entries = new Set<Entry>();
let raf = 0;
let last = 0;
let listening = false;

function tick(now: number) {
  raf = 0;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
  last = now;
  let again = false;
  for (const e of entries) if (e.active) e.scene.read?.();
  for (const e of entries) if (e.active && e.scene.write(now, dt)) again = true;
  if (again) raf = requestAnimationFrame(tick);
  else last = 0;
}

function wake() {
  if (raf) return;
  for (const e of entries) {
    if (e.active) {
      raf = requestAnimationFrame(tick);
      return;
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", wake, { passive: true, capture: true });
  window.addEventListener("resize", wake);
}

function addScene(el: Element, scene: Scene, margin = "50% 0px"): () => void {
  listen();
  const entry: Entry = { scene, active: false };
  entries.add(entry);
  const io = new IntersectionObserver(
    ([e]) => {
      entry.active = !!e?.isIntersecting;
      scene.onActive?.(entry.active);
      if (entry.active) wake();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    entries.delete(entry);
  };
}

const styleCache = new WeakMap<
  HTMLElement | SVGElement,
  Record<string, string>
>();

function put(el: HTMLElement | SVGElement, prop: string, value: string) {
  let c = styleCache.get(el);
  if (!c) styleCache.set(el, (c = {}));
  if (c[prop] === value) return;
  c[prop] = value;
  el.style.setProperty(prop, value);
}

function follow(current: number, target: number, dt: number, tau: number) {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 2e-5 ? target : next;
}

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (u: number) => u * u * (3 - 2 * u);
const easeOutQuart = (u: number) => 1 - Math.pow(1 - u, 4);

type Track = { enter: number; pin: number; all: number; w: number; h: number };

const TAXI = {
  ground: 620,
  jetY: 40,
  stations: [118, 214, 310],
  runway: 372,
  lift: [452, 520] as const,
};

function taxiX(y: number, narrow: boolean) {
  const sm = (a: number, b: number) => smooth(clamp((y - a) / (b - a)));
  const base = narrow ? 50 : 73;
  const bend = narrow ? 9 : 7;
  return base - bend * sm(140, 190) + bend * 1.15 * sm(236, 290);
}

function taxiY(p: number) {
  return 28 + 500 * (0.76 * p + 0.24 * p * p * p * p);
}

function Mask({ children }: { children: ReactNode }) {
  return (
    <span className="m-line">
      <span className="m-in" data-m>
        {children}
      </span>
    </span>
  );
}

function useTrack(
  ref: RefObject<HTMLElement | null>,
  still: boolean,
  draw: (t: Track) => void,
) {
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    if (still) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>(":scope > .v-stage");
    let rect = el.getBoundingClientRect();
    let vh = window.innerHeight;
    let sh = 0;
    let w = 0;
    const cur = { enter: -1, pin: -1, all: -1 };
    return addScene(el, {
      read() {
        rect = el.getBoundingClientRect();
        vh = window.innerHeight;
        sh = stage ? stage.offsetHeight : 0;
        w = el.clientWidth;
      },
      write(_now, dt) {
        const target = {
          enter: clamp((vh - rect.top) / vh),
          pin: stage ? clamp(-rect.top / Math.max(1, rect.height - sh)) : 0,
          all: clamp((vh - rect.top) / Math.max(1, vh + rect.height - sh)),
        };
        let moving = false;
        for (const k of ["enter", "pin", "all"] as const) {
          cur[k] = cur[k] < 0 ? target[k] : follow(cur[k], target[k], dt, 0.09);
          if (cur[k] !== target[k]) moving = true;
        }
        drawRef.current({ ...cur, w, h: sh || vh });
        return moving;
      },
    });
  }, [ref, still]);
}

function useAll(ref: RefObject<HTMLElement | null>, selector: string) {
  const listRef = useRef<HTMLElement[] | null>(null);
  return () =>
    (listRef.current ??= [
      ...(ref.current?.querySelectorAll<HTMLElement>(selector) ?? []),
    ]);
}

function maskIn(
  els: HTMLElement[],
  p: number,
  a: number,
  b: number,
  stagger: number,
) {
  els.forEach((el, i) => {
    const e = easeOutQuart(clamp((p - a - i * stagger) / (b - a)));
    put(
      el,
      "transform",
      e > 0.999
        ? "none"
        : `translate3d(0, ${((1 - e) * 112).toFixed(2)}%, 0)`,
    );
    put(el, "opacity", Math.pow(e, 0.6).toFixed(3));
    const blur = (1 - e) * 6;
    put(el, "filter", blur < 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`);
  });
}

function fadeIn(
  els: HTMLElement[],
  p: number,
  a: number,
  b: number,
  stagger: number,
) {
  els.forEach((el, i) => {
    const e = easeOutQuart(clamp((p - a - i * stagger) / (b - a)));
    put(el, "opacity", e.toFixed(3));
    put(
      el,
      "transform",
      e > 0.999 ? "none" : `translate3d(0, ${((1 - e) * 18).toFixed(2)}px, 0)`,
    );
    const blur = (1 - e) * 4;
    put(el, "filter", blur < 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`);
  });
}

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return still;
}

/* Detailed top-down executive jet SVG with UNIQUE gradient IDs per instance */
function JetTop({
  idPrefix,
  shadow = false,
}: {
  idPrefix: string;
  shadow?: boolean;
}) {
  const bodyId = `${idPrefix}-body`;
  const wingLId = `${idPrefix}-wing-l`;
  const wingRId = `${idPrefix}-wing-r`;
  const glassId = `${idPrefix}-glass`;

  return (
    <>
      <svg
        className="s-jet"
        viewBox="0 0 820 915"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={bodyId}
            x1="340"
            y1="0"
            x2="480"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={shadow ? "#141414" : "#cfd3d8"} />
            <stop offset="0.35" stopColor={shadow ? "#141414" : "#ffffff"} />
            <stop offset="0.65" stopColor={shadow ? "#141414" : "#ffffff"} />
            <stop offset="1" stopColor={shadow ? "#141414" : "#b8bec6"} />
          </linearGradient>
          <linearGradient
            id={wingLId}
            x1="390"
            y1="360"
            x2="30"
            y2="620"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={shadow ? "#141414" : "#f4f6f8"} />
            <stop offset="0.65" stopColor={shadow ? "#141414" : "#e2e6eb"} />
            <stop offset="1" stopColor={shadow ? "#141414" : "#c5ccd4"} />
          </linearGradient>
          <linearGradient
            id={wingRId}
            x1="430"
            y1="360"
            x2="790"
            y2="620"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={shadow ? "#141414" : "#f4f6f8"} />
            <stop offset="0.65" stopColor={shadow ? "#141414" : "#e2e6eb"} />
            <stop offset="1" stopColor={shadow ? "#141414" : "#c5ccd4"} />
          </linearGradient>
          <linearGradient
            id={glassId}
            x1="370"
            y1="110"
            x2="450"
            y2="170"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={shadow ? "#141414" : "#141414"} />
            <stop offset="0.5" stopColor={shadow ? "#141414" : "#3a3f47"} />
            <stop offset="1" stopColor={shadow ? "#141414" : "#141414"} />
          </linearGradient>
        </defs>

        {/* Main Swept Wings */}
        <path
          d="M368 358 L28 572 C18 578 18 594 30 600 L82 606 L372 486 Z"
          fill={`url(#${wingLId})`}
          stroke={shadow ? "none" : "#141414"}
          strokeOpacity={shadow ? 0 : 0.14}
          strokeWidth={shadow ? 0 : 4}
        />
        <path
          d="M452 358 L792 572 C802 578 802 594 790 600 L738 606 L448 486 Z"
          fill={`url(#${wingRId})`}
          stroke={shadow ? "none" : "#141414"}
          strokeOpacity={shadow ? 0 : 0.14}
          strokeWidth={shadow ? 0 : 4}
        />

        {!shadow && (
          <>
            <path d="M360 374 L48 574" stroke="#ffffff" strokeWidth="4" strokeOpacity="0.8" />
            <path d="M460 374 L772 574" stroke="#ffffff" strokeWidth="4" strokeOpacity="0.8" />
            <path d="M98 592 L366 472" stroke="#141414" strokeWidth="2.5" strokeOpacity="0.22" />
            <path d="M722 592 L454 472" stroke="#141414" strokeWidth="2.5" strokeOpacity="0.22" />
          </>
        )}

        {/* Twin Rear Engines */}
        <rect
          x="304"
          y="560"
          width="58"
          height="140"
          rx="27"
          fill={shadow ? "#141414" : "#e3e6ea"}
          stroke={shadow ? "none" : "#141414"}
          strokeOpacity={shadow ? 0 : 0.16}
          strokeWidth={shadow ? 0 : 3}
        />
        <rect
          x="458"
          y="560"
          width="58"
          height="140"
          rx="27"
          fill={shadow ? "#141414" : "#e3e6ea"}
          stroke={shadow ? "none" : "#141414"}
          strokeOpacity={shadow ? 0 : 0.16}
          strokeWidth={shadow ? 0 : 3}
        />
        {!shadow && (
          <>
            <ellipse cx="333" cy="564" rx="22" ry="8" fill="#141414" />
            <ellipse cx="487" cy="564" rx="22" ry="8" fill="#141414" />
            <rect x="314" y="688" width="38" height="14" rx="7" fill="#3a3d42" />
            <rect x="468" y="688" width="38" height="14" rx="7" fill="#3a3d42" />
          </>
        )}

        {/* Rear Horizontal Stabilizer (T-Tail) */}
        <path
          d="M388 730 L226 838 C218 844 222 858 234 858 L280 854 L398 796 L422 796 L540 854 L586 858 C598 858 602 844 594 838 L432 730 Z"
          fill={shadow ? "#141414" : "#eef0f3"}
          stroke={shadow ? "none" : "#141414"}
          strokeOpacity={shadow ? 0 : 0.14}
          strokeWidth={shadow ? 0 : 3}
        />

        {/* Fuselage */}
        <path
          d="M410 18 C372 44 354 124 352 222 L352 585 C354 688 378 825 410 896 C442 825 466 688 468 585 L468 222 C466 124 448 44 410 18 Z"
          fill={`url(#${bodyId})`}
          stroke={shadow ? "none" : "#141414"}
          strokeOpacity={shadow ? 0 : 0.18}
          strokeWidth={shadow ? 0 : 4}
        />

        {/* Vertical Tail Fin */}
        <path
          d="M410 660 L398 842 L410 892 L422 842 Z"
          fill={shadow ? "#141414" : "#FF4D29"}
        />

        {/* Cockpit Windshield */}
        <path
          d="M410 112 C382 118 368 142 365 166 L380 174 C389 152 398 142 410 140 C422 142 431 152 440 174 L455 166 C452 142 438 118 410 112 Z"
          fill={`url(#${glassId})`}
        />

        {/* Theme Accent Stripes */}
        {!shadow && (
          <>
            <path d="M402 184 L402 640" stroke="#FF4D29" strokeWidth="6" />
            <path d="M418 184 L418 640" stroke="#141414" strokeWidth="3" strokeOpacity="0.2" />
            <circle cx="410" cy="240" r="6" fill="#FF4D29" />
          </>
        )}
      </svg>

      {shadow ? null : (
        <>
          <span className="s-jet-light s-jet-light--port" />
          <span className="s-jet-light s-jet-light--star" />
          <span className="s-jet-light s-jet-strobe s-jet-strobe--port" />
          <span className="s-jet-light s-jet-strobe s-jet-strobe--star" />
          <span className="s-jet-light s-jet-beacon" />
        </>
      )}
    </>
  );
}

export function TaxiingJetSteps({
  id = "experience",
  label = "Work Experience",
  titleLine1 = "My Career",
  titleLine2 = "Journey",
  titleAccent = "So Far.",
  accentColor = "#FF4D29",
  steps,
}: TaxiingJetStepsProps) {
  const still = useStill();
  const ref = useRef<HTMLElement>(null);
  const ground = useRef<HTMLDivElement>(null);
  const jet = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const masks = useAll(ref, "[data-m]");
  const fades = useAll(ref, "[data-f]");
  const [narrow, setNarrow] = useState(false);

  // Track scroll direction so airplane faces DOWN when scrolling down, UP when scrolling up
  const prevPinRef = useRef(0);
  const headingFlipRef = useRef(180); // 180 = nose down, 0 = nose up

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px), (max-aspect-ratio: 4/5)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const draw = (p: number, w: number, h: number) => {
    const y = taxiY(p);
    const x = taxiX(y, narrow);

    const deltaP = p - prevPinRef.current;
    if (Math.abs(deltaP) > 0.0004) {
      headingFlipRef.current = deltaP > 0 ? 180 : 0;
      prevPinRef.current = p;
    }

    const dx = ((taxiX(y + 2, narrow) - taxiX(y - 2, narrow)) / 100) * w;
    const dy = (4 / 100) * h;
    const tangent = (Math.atan2(dx, dy) * 180) / Math.PI;
    // Nose points DOWN (180 - tangent) on scroll down, UP (tangent) on scroll up
    const angle =
      headingFlipRef.current === 180 ? 180 - tangent : tangent;

    const up = smooth(
      clamp((y - TAXI.lift[0]) / (TAXI.lift[1] - TAXI.lift[0])),
    );

    if (ground.current) {
      put(
        ground.current,
        "transform",
        `translate3d(0, ${((-(y - TAXI.jetY) / TAXI.ground) * 100).toFixed(3)}%, 0)`,
      );
    }

    const place = `translate3d(${x.toFixed(3)}vw, 0, 0)`;
    if (jet.current) {
      put(
        jet.current,
        "transform",
        `${place} translate(-50%, -50%) rotate(${angle.toFixed(2)}deg) scale(${(1 + up * 0.28).toFixed(4)})`,
      );
    }

    const off = h * (0.04 + up * 0.14);
    if (shadow.current) {
      put(
        shadow.current,
        "transform",
        `${place} translate(-50%, -50%) translate(${(-off * 0.85).toFixed(1)}px, ${(off * 0.75).toFixed(1)}px) rotate(${angle.toFixed(2)}deg) scale(${(1 - up * 0.06).toFixed(4)})`,
      );
      put(shadow.current, "opacity", (0.24 * (1 - up * 0.75)).toFixed(3));
      put(shadow.current, "filter", `blur(${(6 + up * 12).toFixed(1)}px)`);
    }

    // Show ONLY the active experience card matching the current station
    const active = Math.min(
      steps.length - 1,
      Math.max(
        0,
        TAXI.stations.reduce((n, s) => (y >= s - 12 ? n + 1 : n), 0) - 1,
      ),
    );
    items.current.forEach((li, i) => {
      if (!li) return;
      li.classList.toggle("is-now", i === active);
    });
  };

  useTrack(ref, still, (t) => {
    maskIn(masks(), t.enter, 0.25, 0.58, 0.05);
    fadeIn(fades(), t.enter, 0.4, 0.72, 0.05);
    draw(t.pin, t.w, t.h);
  });

  useEffect(() => {
    if (!still || !ref.current) return;
    draw(0.42, ref.current.clientWidth, window.innerHeight);
  });

  const at = (y: number) => `${((y / TAXI.ground) * 100).toFixed(4)}%`;
  const line: string[] = [];
  for (let y = 0; y <= TAXI.runway + 4; y += 2) {
    line.push(`${taxiX(y, narrow).toFixed(3)},${y}`);
  }
  const lights: [number, number][] = [];
  for (let y = 8; y < TAXI.runway - 6; y += 22) {
    lights.push([y, taxiX(y, narrow)]);
  }
  const rx = taxiX(TAXI.runway, narrow);

  return (
    <div
      className={`tjs${still ? " tjs--still" : ""}`}
      style={{ ["--tjs-accent" as string]: accentColor }}
    >
      <style>{CSS}</style>
      <section id={id} className="v s-taxi" ref={ref} aria-label={label}>
        <div className="v-stage s-taxi-stage">
          <div className="s-taxi-ground" ref={ground} aria-hidden="true">
            <div
              className="s-taxi-runway"
              style={{
                top: at(TAXI.runway),
                left: `${rx - (narrow ? 34 : 17)}%`,
                right: `${100 - rx - (narrow ? 34 : 17)}%`,
              }}
            >
              <div className="s-taxi-threshold">
                {Array.from({ length: 8 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
              <span className="s-taxi-designator">27</span>
              <span className="s-taxi-centre" />
            </div>

            <svg
              className="s-taxi-paint"
              viewBox={`0 0 100 ${TAXI.ground}`}
              preserveAspectRatio="none"
            >
              <polyline className="s-taxi-tyres" points={line.join(" ")} />
              <polyline className="s-taxi-line" points={line.join(" ")} />
            </svg>

            {lights.map(([y, x], i) => (
              <Fragment key={i}>
                <span
                  className="s-taxi-light"
                  style={{
                    top: at(y),
                    left: `calc(${x}% - ${narrow ? 30 : 13}vmin)`,
                  }}
                />
                <span
                  className="s-taxi-light"
                  style={{
                    top: at(y),
                    left: `calc(${x}% + ${narrow ? 30 : 13}vmin)`,
                  }}
                />
              </Fragment>
            ))}

            {TAXI.stations.slice(0, steps.length).map((y, i) => (
              <span
                key={y}
                className="s-taxi-mark"
                style={{
                  top: at(y),
                  left: `calc(${taxiX(y, narrow)}% + ${narrow ? 7 : 5}vmin)`,
                }}
              >
                {steps[i]?.step ?? String(i + 1).padStart(2, "0")}
              </span>
            ))}
          </div>

          <div className="s-taxi-shade" aria-hidden="true" />

          <div
            className="s-taxi-jet s-taxi-jet--shadow"
            ref={shadow}
            aria-hidden="true"
          >
            <JetTop idPrefix="jet-shadow" shadow />
          </div>
          <div className="s-taxi-jet" ref={jet} aria-hidden="true">
            <JetTop idPrefix="jet-main" />
          </div>

          <div className="s-taxi-copy">
            <p className="s-label" data-f>
              <span className="s-label-dot" />
              {label}
            </p>
            <h2 className="s-h3">
              <Mask>{titleLine1}</Mask>
              <Mask>
                {titleLine2}{" "}
                <em className="accent">{titleAccent}</em>
              </Mask>
            </h2>

            {/* Only ONE active experience card shows at a time */}
            <ol className="s-taxi-steps">
              {steps.map((item, i) => (
                <li
                  key={item.company}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  className={i === 0 ? "is-now" : ""}
                >
                  <div className="s-taxi-card">
                    <div className="s-taxi-step-head">
                      <span className="s-taxi-step-num">
                        {item.step ?? String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="s-taxi-step-total">
                        / {String(steps.length).padStart(2, "0")}
                      </span>
                      {item.duration && (
                        <span className="s-taxi-step-dur">{item.duration}</span>
                      )}
                    </div>

                    <div className="s-taxi-company-row">
                      {item.logo && (
                        <img
                          src={item.logo}
                          alt={item.company}
                          className="s-taxi-logo"
                        />
                      )}
                      <div>
                        <h3 className="s-taxi-step-company">{item.company}</h3>
                        <p className="s-taxi-step-role">{item.role}</p>
                      </div>
                    </div>

                    <p className="s-taxi-step-desc">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.tjs {
  width: 100%;
  min-width: 0;
  --tjs-accent: #FF4D29;
  --g: clamp(24px, 4.5vw, 76px);
  font-family: "Inter", system-ui, -apple-system, sans-serif;
  line-height: normal;
  color: #141414;
  background: #F4F1EC;
  -webkit-font-smoothing: antialiased;
}

.tjs .accent {
  font-style: normal;
  font-weight: 900;
  color: var(--tjs-accent);
}

.tjs .s-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 clamp(14px, 2svh, 20px);
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgb(255 77 41 / 0.28);
  background: rgb(255 77 41 / 0.1);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--tjs-accent);
}

.tjs .s-label-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tjs-accent);
}

.tjs .s-h3 {
  margin: 0;
  font-size: clamp(32px, 3.8vw, 60px);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: #141414;
}

.tjs .m-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.14em;
  margin-bottom: -0.14em;
}

.tjs .m-in { display: block; }

.tjs:not(.tjs--still) [data-m] {
  transform: translate3d(0, 112%, 0);
  opacity: 0;
}

.tjs:not(.tjs--still) [data-f] { opacity: 0; }

.tjs .s-taxi { height: 380svh; }

/* Warm bone architectural apron surface matching portfolio theme */
.tjs .s-taxi-stage,
.tjs .s-taxi-ground {
  background-color: #F4F1EC;
  background-image:
    radial-gradient(rgb(20 20 20 / 0.08) 1px, transparent 0),
    linear-gradient(to right, rgb(20 20 20 / 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgb(20 20 20 / 0.03) 1px, transparent 1px);
  background-size: 26px 26px, 120px 120px, 120px 120px;
}

.tjs .s-taxi-ground {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 620%;
  will-change: transform;
}

.tjs .s-taxi-paint {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.tjs .s-taxi-paint polyline {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.tjs .s-taxi-tyres {
  stroke: rgb(20 20 20 / 0.08);
  stroke-width: 52px;
}

.tjs .s-taxi-line {
  stroke: #141414;
  stroke-width: 3.5px;
  opacity: 0.55;
}

.tjs .s-taxi-light {
  position: absolute;
  width: 7px;
  height: 7px;
  margin: -3.5px 0 0 -3.5px;
  border-radius: 50%;
  background: var(--tjs-accent);
  box-shadow:
    0 0 8px 2px rgb(255 77 41 / 0.55),
    0 0 22px 6px rgb(255 77 41 / 0.2);
}

.tjs .s-taxi-mark {
  position: absolute;
  font-size: clamp(72px, 12vmin, 152px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.05em;
  color: #141414;
  opacity: 0.22;
  transform: translateY(-50%);
}

.tjs .s-taxi-runway {
  position: absolute;
  bottom: 0;
  background: rgb(20 20 20 / 0.07);
  box-shadow:
    inset 3px 0 0 rgb(20 20 20 / 0.35),
    inset -3px 0 0 rgb(20 20 20 / 0.35);
}

.tjs .s-taxi-threshold {
  display: flex;
  justify-content: center;
  gap: 2.2%;
  height: 2.6%;
  margin-top: 1.4%;
  padding: 0 6%;
}

.tjs .s-taxi-threshold span {
  flex: 1;
  background: rgb(20 20 20 / 0.32);
}

.tjs .s-taxi-designator {
  display: block;
  margin-top: 1.6%;
  font-size: clamp(86px, 15vmin, 190px);
  font-weight: 800;
  line-height: 1;
  text-align: center;
  color: rgb(20 20 20 / 0.22);
  transform: rotate(180deg);
}

.tjs .s-taxi-centre {
  position: absolute;
  top: 14%;
  bottom: 0;
  left: 50%;
  width: 5px;
  margin-left: -2.5px;
  background: repeating-linear-gradient(180deg, rgb(255 77 41 / 0.65) 0 56px, transparent 56px 104px);
}

.tjs .s-taxi-shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, #F4F1EC 0%, rgb(244 241 236 / 0.88) 32%, rgb(244 241 236 / 0) 48%),
    radial-gradient(90% 80% at 73% 48%, rgb(255 77 41 / 0.08), transparent 62%);
}

.tjs .s-taxi-jet {
  position: absolute;
  top: 48%;
  left: 0;
  height: min(44vmin, 440px);
  aspect-ratio: 820 / 915;
  will-change: transform;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.tjs .s-jet {
  display: block;
  width: 100%;
  height: 100%;
}

.tjs .s-jet-light {
  position: absolute;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
}

.tjs .s-jet-light--port {
  top: 63.5%;
  left: 3.6%;
  background: #ff4d29;
  box-shadow: 0 0 8px 3px rgb(255 77 41 / 0.7);
}

.tjs .s-jet-light--star {
  top: 62.5%;
  left: 96.3%;
  background: #22c55e;
  box-shadow: 0 0 8px 3px rgb(34 197 94 / 0.65);
}

.tjs .s-jet-strobe {
  background: #fff;
  box-shadow: 0 0 10px 4px rgb(255 255 255 / 0.95);
  opacity: 0;
  animation: s-strobe 1.6s infinite;
}

.tjs .s-jet-strobe--port { top: 65.5%; left: 3.6%; }
.tjs .s-jet-strobe--star { top: 64.5%; left: 96.3%; }

.tjs .s-jet-beacon {
  top: 50%;
  left: 50%;
  background: #FF4D29;
  box-shadow: 0 0 10px 3px rgb(255 77 41 / 0.8);
  animation: s-beacon 1.2s infinite;
}

@keyframes s-strobe {
  0%, 6%, 12%, 100% { opacity: 0; }
  3%, 9% { opacity: 1; }
}

@keyframes s-beacon {
  0%, 100% { opacity: 0.2; }
  10%, 30% { opacity: 1; }
}

.tjs .s-taxi-copy {
  position: absolute;
  top: 50%;
  left: var(--g);
  width: min(46vw, 580px);
  transform: translateY(-50%);
}

/* Stack all 3 items in the SAME grid cell so ONLY the active one shows */
.tjs .s-taxi-steps {
  display: grid;
  margin: clamp(24px, 4svh, 36px) 0 0;
  padding: 0;
  list-style: none;
}

.tjs .s-taxi-steps li {
  grid-area: 1 / 1;
  opacity: 0;
  transform: translateY(20px);
  pointer-events: none;
  transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
}

.tjs .s-taxi-steps li.is-now {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.tjs .s-taxi-card {
  padding: 24px 26px;
  border-radius: 22px;
  border: 1px solid rgb(20 20 20 / 0.1);
  background: rgb(255 255 255 / 0.92);
  box-shadow: 0 22px 48px -20px rgb(20 20 20 / 0.16);
  backdrop-filter: blur(12px);
}

.tjs .s-taxi-step-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
}

.tjs .s-taxi-step-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 14px;
  font-weight: 800;
  color: var(--tjs-accent);
}

.tjs .s-taxi-step-total {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  font-weight: 600;
  color: rgb(20 20 20 / 0.42);
}

.tjs .s-taxi-step-dur {
  margin-left: auto;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgb(255 77 41 / 0.25);
  background: rgb(255 77 41 / 0.1);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  color: var(--tjs-accent);
  text-transform: uppercase;
}

.tjs .s-taxi-company-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.tjs .s-taxi-logo {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  object-fit: contain;
  background: #ffffff;
  border: 1px solid rgb(20 20 20 / 0.08);
  padding: 6px;
  flex-shrink: 0;
}

.tjs .s-taxi-step-company {
  margin: 0;
  font-size: clamp(19px, 1.5vw, 23px);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #141414;
}

.tjs .s-taxi-step-role {
  margin: 2px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--tjs-accent);
}

.tjs .s-taxi-step-desc {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.65;
  color: #5C574F;
}

.tjs .v { position: relative; }

.tjs .v-stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
  overflow: hidden;
  contain: layout paint;
}

@media (max-width: 640px), (max-aspect-ratio: 4/5) {
  .tjs .s-taxi { height: 320svh; }
  .tjs .s-taxi-shade {
    background: linear-gradient(180deg, #F4F1EC 0%, rgb(244 241 236 / 0) 26%, rgb(244 241 236 / 0) 56%, #F4F1EC 90%);
  }
  .tjs .s-taxi-jet {
    top: 40%;
    height: min(44vw, 26svh);
  }
  .tjs .s-taxi-copy {
    inset: 28px 18px 22px;
    width: auto;
    display: flex;
    flex-direction: column;
    transform: none;
  }
  .tjs .s-h3 {
    font-size: clamp(28px, 8vw, 38px);
  }
  .tjs .s-taxi-steps {
    margin-top: auto;
  }
  .tjs .s-taxi-card {
    padding: 16px 18px;
    border-radius: 18px;
  }
  .tjs .s-taxi-logo {
    width: 40px;
    height: 40px;
  }
  .tjs .s-taxi-step-company {
    font-size: 17px;
  }
  .tjs .s-taxi-step-role {
    font-size: 13px;
  }
  .tjs .s-taxi-step-desc {
    font-size: 12.5px;
    line-height: 1.5;
  }
}

.tjs--still .v { height: auto; }
.tjs--still .v-stage {
  position: relative;
  height: 100svh;
  min-height: 540px;
}
`;

export default TaxiingJetSteps;
