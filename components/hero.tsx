"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Inter_Tight } from "next/font/google";


gsap.registerPlugin(useGSAP);

const font = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"] });

/* Swap these for screenshots of your web hero sections */
const CARDS = [
  { src: "/hero-images/Mood-mosaic.png", alt: "Mood Mosaic website hero" },
  { src: "/hero-images/cadence.png", alt: "Cadence website hero" },
  { src: "/hero-images/subflow.png", alt: "Subflow website hero" },
];

/* Final fan layout: x in card-widths, y in px (at a 600px card), rotation in deg */
const LAYOUT = [
  { x: -0.8, y: 90, r: -9 },
  { x: 0, y: 0, r: 0 },
  { x: 0.8, y: 90, r: 9 },
];

const ROTATE_WORDS = ["design", "build", "deploy"];

/* Heading broken into lines of words: [text, tone] */
const LINES: [string, "b" | "g"][][] = [
  [["I", "b"], ["don't", "g"], ["just", "g"], ["imagine.", "g"]],
  [["I", "b"], ["__ROTATE__", "b"]],
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const outers = gsap.utils.toArray<HTMLElement>(".card-outer");
      const inners = gsap.utils.toArray<HTMLElement>(".card-inner");
      const words = gsap.utils.toArray<HTMLElement>(".word");

      /* Positions the fan. Everything scales with the card's actual rendered width,
         so it works on any screen size. */
      const place = () => {
        const w = outers[0].offsetWidth;
        const vw = window.innerWidth;
        const spread = vw < 640 ? 0.6 : vw < 1024 ? 0.85 : 1;
        const rotScale = vw < 640 ? 0.8 : 1;
        outers.forEach((el, i) =>
          gsap.set(el, {
            xPercent: -50,
            x: LAYOUT[i].x * w * spread,
            y: LAYOUT[i].y * (w / 600),
            rotation: LAYOUT[i].r * rotScale,
            transformOrigin: "50% 100%",
          })
        );
      };
      place();
      window.addEventListener("resize", place);

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------- Intro timeline ---------- */
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from(".hero-badge", { y: 14, opacity: 0, duration: 0.8 })
          .from(
            words,
            {
              yPercent: 115,
              opacity: 0,
              filter: "blur(14px)",
              duration: 1.1,
              stagger: 0.07,
            },
            "-=0.5"
          )
          .from(".hero-sub", { y: 18, opacity: 0, duration: 0.9 }, "-=0.7")
          .from(
            ".hero-cta",
            { y: 18, opacity: 0, scale: 0.94, duration: 0.9, ease: "back.out(1.6)" },
            "-=0.7"
          )
          .from(
            outers,
            {
              x: 0,
              y: () => outers[0].offsetWidth * 0.6,
              rotation: 0,
              scale: 0.8,
              opacity: 0,
              duration: 1.6,
              ease: "expo.out",
              stagger: { each: 0.14, from: "center" },
            },
            "-=1.2"
          )
          .from(
            ".card-img",
            { scale: 1.25, duration: 2, ease: "power3.out", stagger: 0.14 },
            "<"
          );

        /* ---------- Endless gentle float (starts after the intro) ---------- */
        tl.add(() => {
          inners.forEach((el, i) => {
            gsap.to(el, {
              y: -10 - i * 3,
              duration: 3 + i * 0.5,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });
          });
        }, "-=0.4");

        /* ---------- Pointer parallax (fine pointers only) ---------- */
        if (window.matchMedia("(pointer: fine)").matches) {
          const depth = [-5, 7, -5];
          const quick = inners.map((el) =>
            gsap.quickTo(el, "xPercent", { duration: 0.9, ease: "power3.out" })
          );
          const quickRot = inners.map((el) =>
            gsap.quickTo(el, "rotation", { duration: 1.1, ease: "power3.out" })
          );

          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            quick.forEach((q, i) => q(nx * depth[i]));
            quickRot.forEach((q, i) => q(nx * (i === 1 ? 2 : -1.5)));
          };
          const el = root.current;
          if (el) {
            el.addEventListener("pointermove", onMove);
            return () => el.removeEventListener("pointermove", onMove);
          }
        }
      });

      return () => {
        window.removeEventListener("resize", place);
        mm.revert();
      };
    },
    { scope: root }
  );

  /* ---------- Card hover ---------- */
  const hoverIn = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.6, ease: "power3.out" });
    gsap.set(e.currentTarget.parentElement, { zIndex: 40 });
  });
  const hoverOut = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.7, ease: "power3.out" });
    gsap.set(e.currentTarget.parentElement, { clearProps: "zIndex" });
  });

  /*
    HOW THE LAPTOP / DESKTOP (lg and up) FIT WORKS
    ----------------------------------------------
    --u is one "unit" = the smaller of 1vw and 1.6svh (capped at 20px).
    On lg+ the section is exactly 100svh, and the text sizes, spacing and
    card width are all multiples of --u. So the whole hero scales as one piece
    and always fits the screen height, whatever the aspect ratio.
    Phones and tablets (below lg) keep the previous layout untouched.
  */
  return (
    <section
      ref={root}
      className={`${font.className}
        relative flex min-h-[70svh] w-full flex-col overflow-hidden bg-white text-black sm:min-h-[100svh] lg:h-[100svh] lg:min-h-0 mb-50
        [--u:min(1vw,1.6svh,20px)]
        [--card-w:min(76vw,380px)]
        sm:[--card-w:min(62vw,560px)]
        lg:[--card-w:calc(var(--u)*48)]`}
    >
      {/* ---------- Copy ---------- */}
      <div className="relative z-20 flex flex-col lg:flex-1 lg:justify-center lg:pt-[calc(var(--u)*5.5)]">
        <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 pt-[clamp(5rem,13vh,9rem)] text-center lg:max-w-[calc(var(--u)*76)] lg:pt-0">
          <a
            href="#contact"
            className="hero-badge inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-[#f4f4f4] px-4 py-2 text-[clamp(0.75rem,0.7rem+0.2vw,0.9rem)] font-semibold tracking-[-0.02em] text-black shadow-[0_4px_10px_rgba(0,0,0,0.12)] transition-shadow hover:shadow-[0_2px_6px_rgba(0,0,0,0.12)] lg:px-[max(1rem,calc(var(--u)*1.1))] lg:py-[max(0.5rem,calc(var(--u)*0.55))] lg:text-[max(0.8125rem,calc(var(--u)*0.95))]"
          >
            <span
              className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
              aria-hidden="true"
            />
            Available
          </a>

          <h1 className="mt-6 text-balance text-[clamp(2.25rem,1rem+4vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.05em] lg:mt-[calc(var(--u)*1.6)] lg:text-[max(2.5rem,calc(var(--u)*5.1))]">
            {LINES.map((line, li) => (
              <span key={li} className="block">
                {line.map(([text, tone], wi) => (
                  <span
                    key={wi}
                    className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom last:mr-0"
                  >
                    {text === "__ROTATE__" ? (
                      <RotatingWord />
                    ) : (
                      <span
                        className={`word inline-block ${tone === "g" ? "text-[#8a8a8a]" : "text-black"}`}
                      >
                        {text}
                      </span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-sub mx-auto mt-5 max-w-[34ch] text-[clamp(0.9rem,0.8rem+0.35vw,1.2rem)] font-medium leading-snug tracking-[-0.01em] text-black/50 sm:max-w-[44ch] lg:mt-[calc(var(--u)*1.4)] lg:max-w-[60ch] lg:text-[max(0.9375rem,calc(var(--u)*1.2))]">
            I'm Yoftahe Tadele, a digital designer creating refined websites and digital
            experiences with clarity, purpose and character.
          </p>

          <a
            href="#work"
            className="hero-cta group mt-7 inline-flex items-center gap-3 rounded-full bg-black px-6 py-3 text-[clamp(0.85rem,0.8rem+0.2vw,1rem)] font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-[1.03] lg:mt-[calc(var(--u)*1.9)] lg:px-[max(1.5rem,calc(var(--u)*1.7))] lg:py-[max(0.75rem,calc(var(--u)*0.85))] lg:text-[max(0.875rem,calc(var(--u)*1.05))]"
          >
            View All Collections
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      {/* ---------- Cards ----------
          Below lg: sits BELOW the copy in normal flow (never overlapping it).
          lg and up: a fixed-height strip at the bottom of the 100svh section. */}
      <div className="relative z-10 mt-10 min-h-[calc(var(--card-w)*0.68)] flex-1 lg:mt-0 lg:min-h-0 lg:flex-none lg:h-[calc(var(--card-w)*0.56)]">
        {CARDS.map((c, i) => (
          <div
            key={c.alt}
            className="card-outer absolute bottom-[calc(var(--card-w)*-0.16)] left-1/2 w-[var(--card-w)]"
            style={{ zIndex: i === 1 ? 30 : 20 }}
          >
            <div
              className="card-inner aspect-[16/11] w-full overflow-hidden rounded-[4%] border border-white/70 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)] will-change-transform"
              onMouseEnter={hoverIn}
              onMouseLeave={hoverOut}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.src}
                alt={c.alt}
                draggable={false}
                className="card-img h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* soft fade at the bottom edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-16 bg-gradient-to-t from-white/90 to-transparent" />
    </section>
  );
}

/* ---------- rotating word with blur transition ---------- */
function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROTATE_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="relative inline-block h-[1em] w-[4.6em] rounded bg-accent px-[0.25em] py-[0.02em] align-top text-accent-foreground"
      style={{ transform: "translateY(0.08em)" }}
    >
      {ROTATE_WORDS.map((w, i) => {
        const active = i === index;
        return (
          <span
            key={w}
            className="absolute left-[0.25em] top-0 transition-all duration-700 ease-out"
            style={{
              opacity: active ? 1 : 0,
              filter: active ? "blur(0px)" : "blur(8px)",
              transform: active ? "translateY(0)" : "translateY(-60%)",
            }}
          >
            {w}
          </span>
        );
      })}
    </span>
  );
}