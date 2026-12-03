"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Inter_Tight } from "next/font/google";

gsap.registerPlugin(useGSAP);

const font = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"] });

/* Swap these for screenshots of your web hero sections (e.g. "/hero-1.png") */
const CARDS = [
  {
    src: "/hero-images/Mood-mosaic.png",
    alt: "Mountain valley at sunrise",
  },
  {
    src: "/hero-images/cadence.png",
    alt: "Starry night over snowy mountains",
  },
  {
    src: "/hero-images/subflow.png",
    alt: "Foggy forest at dawn",
  },
];

/* Final fan layout: [x offset (× card width), y offset (px), rotation (deg)] */
const LAYOUT = [
  { x: -0.8, y: 90, r: -9 },
  { x: 0, y: 0, r: 0 },
  { x: 0.8, y: 90, r: 9 },
];

/* Heading broken into lines of words: [text, tone] */
const ROTATE_WORDS = ["design", "build", "deploy"];

const LINES = [
  [["I", "b"], ["don't", "g"], ["just", "g"], ["imagine.", "g"]],
  [["I", "b"], ["__ROTATE__", "b"]],
];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const outers = gsap.utils.toArray(".card-outer");
      const inners = gsap.utils.toArray(".card-inner");
      const words = gsap.utils.toArray(".word");

      const place = () => {
        const w = (outers[0] as HTMLElement).offsetWidth;
        const spread = window.innerWidth < 640 ? 0.58 : 1;
        outers.forEach((el, i) =>
          gsap.set(el as HTMLElement, {
            xPercent: -50,
            x: LAYOUT[i].x * w * spread,
            y: LAYOUT[i].y,
            rotation: LAYOUT[i].r,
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

        tl.from(words, {
          yPercent: 115,
          opacity: 0,
          filter: "blur(14px)",
          duration: 1.1,
          stagger: 0.07,
        })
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
              y: 340,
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
            gsap.to(el as HTMLElement, {
              y: -12 - i * 3,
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
            gsap.quickTo(el as HTMLElement, "xPercent", {
              duration: 0.9,
              ease: "power3.out",
            })
          );
          const quickRot = inners.map((el) =>
            gsap.quickTo(el as HTMLElement, "rotation", {
              duration: 1.1,
              ease: "power3.out",
            })
          );

          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            quick.forEach((q) => q(nx * depth[0]));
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

      return () => window.removeEventListener("resize", place);
    },
    { scope: root }
  );

  /* ---------- Card hover ---------- */
  const hoverIn = contextSafe((e: React.MouseEvent) => {
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.6, ease: "power3.out" });
    gsap.to(e.currentTarget.parentElement, { zIndex: 40, duration: 0 });
  });
  const hoverOut = contextSafe((e: React.MouseEvent) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.7, ease: "power3.out" });
    gsap.to(e.currentTarget.parentElement, { clearProps: "zIndex", duration: 0 });
  });

  return (
    <section
      ref={root}
      className={`${font.className} relative h-screen min-h-[65vh] w-full overflow-hidden bg-[#fff] text-black`}
    >
      {/* ---------- Copy ---------- */}
      <div className="relative z-10 mx-auto flex max-w-[90vw] flex-col items-center px-6 pt-40 text-center md:pt-35">
         <a
          href="#contact"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/[0.06] bg-[#f4f4f4] px-6 py-[9px] text-[0.75vw] font-semibold tracking-[-0.02em] text-black shadow-[0_4px_10px_rgba(0,0,0,0.12)] transition-shadow hover:shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
        >
          <span
            className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
            aria-hidden="true"
          />
          Available
        </a>
        <h1 className="text-[2vw] font-medium leading-[1.02] tracking-[-0.05em] sm:text-[2.75vw] md:text-[3.5vw]">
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

        <p className="hero-sub mt-5 max-w-[60vw] mx-auto text-[0.75vw] font-medium tracking-[-0.01em] text-black/50 md:text-[0.8vw] md:max-w-[30vw]">
         I'm Yoftahe Tadele, a digital designer creating refined websites and digital experiences with clarity, purpose and character.
        </p>

      

        <a
          href="#work"
          className="hero-cta group mt-7 inline-flex items-center gap-3 rounded-full bg-black px-6 py-3 text-[0.75vw] font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-[1.03]"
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

      {/* ---------- Cards ---------- */}
      <div className="absolute inset-x-0 bottom-[-5%] z-10 h-[48%]">
        {CARDS.map((c, i) => (
          <div
            key={c.alt}
            className="card-outer absolute bottom-0 left-1/2 w-[82vw] sm:w-[60vw] lg:w-[min(51vw,680px)]"
            style={{ zIndex: i === 1 ? 30 : 20 }}
          >
            <div
              className="card-inner aspect-[16/11] w-full overflow-hidden rounded-[4%] border border-white/70 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)] will-change-transform"
              onMouseEnter={hoverIn}
              onMouseLeave={hoverOut}
            >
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
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-24 bg-gradient-to-t from-[#f3f3f3]/90 to-transparent" />
    </section>
  );
}

/* ---------- rotating word with blur transition (button-styled) ---------- */
function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROTATE_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block h-[1em] w-[5em] align-top px-2.5 py-0.5 rounded bg-accent text-accent-foreground" style={{ transform: "translateY(8px)" }}>
      {ROTATE_WORDS.map((w, i) => {
        const active = i === index;
        return (
          <span
            key={w}
            className="absolute left-0 top-0 transition-all duration-700 ease-out"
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
