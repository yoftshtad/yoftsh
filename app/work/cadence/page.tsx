"use client";

import { Fragment, useEffect, useRef } from "react";
import { Inter_Tight } from "next/font/google";
import { ProjectConfig } from '../project-types'

export const projectConfig: ProjectConfig = {
  slug: 'cadence',
  name: 'Cadence',
  type: 'Digital Experience',
  thumbnail: '/cadence/cadence_thumbnail.png',
  description: 'A focused interface system for presenting culture, stories and selected work with clarity.',
}

/* ╔══════════════════════════════════════════════════════════════════╗
   ║                     ✏️  EDIT YOUR CONTENT HERE                    ║
   ╚══════════════════════════════════════════════════════════════════╝

   HOW TO USE
   ─────────────────────────────────────────────────────────────────
   • Images:  put files in  /public/cadence/  and write the path
              like "/cadence/01.png"  (a full https:// link works too).
              Just replace the Unsplash links below.
   • Videos:  use a .mp4 or .webm path. The page detects it by itself.
              To set a poster image use:
              { src: "/cadence/demo.mp4", poster: "/cadence/demo.png" }
   • Alt text (optional):  { src: "/cadence/01.png", alt: "Homepage" }
   • Bold text:  wrap words in **double asterisks** inside `text`.
   • Heading / text are optional. Leave them out and the block shows
     only images.

   LAYOUT  (how many images sit side by side)
     "full"  → 1 image across
     "two"   → 2 images across
     "three" → 3 images across
     (all of them stack in one column on phones)

   RATIO  (shape of each image, optional)
     "landscape" → 16:10  (default for "two" / "three")  ← website shots
     "wide"      → 16:9   (default for "full")
     "portrait"  → 3:4    ← mobile screenshots
     "square"    → 1:1

   To add a section: copy one { ... } block and paste it below.
   To remove one: delete the whole { ... } block.
   ────────────────────────────────────────────────────────────────── */

const project: Project = {
  title: "A coffee bar in blue and pink.",
  client: "Kora",
  year: "2025",
  description:
    "Kora wanted a neighbourhood coffee bar with a brand as easy-going as its regulars, from the awning to the iced-coffee cups.",
  scope: ["Brand Identity", "Packaging", "Merchandise"],
  liveUrl: "https://example.com", // delete this line to hide the "View Live Site" link

  blocks: [
    /* ── Block 1: two images, no text ── */
    {
      layout: "two",
      media: [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      ],
    },

    /* ── Block 2: heading + text + two images ── */
    {
      layout: "two",
      heading: "Videos sit in a block like images.",
      text: "Turn on Show Video in a Media row, upload an MP4 or paste a hosted link in Video URL, and set the Image as its poster. **The poster shows until the video starts.**",
      media: [
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=80",
      ],
    },

    /* ── Block 3: heading + text + one wide image ── */
    {
      layout: "full",
      heading: "Videos play on their own.",
      text: "They play muted on a loop while they're on screen and **pause when you scroll past.**",
      media: [
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=2000&q=80",
      ],
    },

    /* ── Block 4: two images, no text ── */
    {
      layout: "two",
      media: [
        "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1600&q=80",
      ],
    },

    /* ── Block 5: heading + text + one wide image ── */
    {
      layout: "full",
      heading: "Mix layouts down the page.",
      text: "Each block picks its own Layout: Full Width, 2 Columns or 3 Columns. **Alternate them to pace a case study, wide shots first and details after.**",
      media: [
        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=2000&q=80",
      ],
    },

    /* ── Block 6: mobile screenshots, three portrait images ── */
    {
      layout: "three",
      ratio: "portrait",
      media: [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80",
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80",
      ],
    },
  ],
};

/* ╔══════════════════════════════════════════════════════════════════╗
   ║            ⛔  YOU DON'T NEED TO TOUCH ANYTHING BELOW             ║
   ╚══════════════════════════════════════════════════════════════════╝ */

const font = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"] });

/* ---------- types ---------- */
type MediaItem = string | { src: string; alt?: string; poster?: string };

type Block = {
  layout: "full" | "two" | "three";
  ratio?: "portrait" | "landscape" | "square" | "wide";
  heading?: string;
  text?: string;
  media: MediaItem[];
};

type Project = {
  title: string;
  client: string;
  year: string;
  description: string;
  scope: string[];
  liveUrl?: string;
  blocks: Block[];
};

/* ---------- lookups ---------- */
const RATIO = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
  wide: "aspect-video",
} as const;

const GRID = {
  full: "grid-cols-1",
  two: "grid-cols-1 min-[480px]:grid-cols-2",
  three: "grid-cols-1 min-[480px]:grid-cols-3",
} as const;

/* Text column: narrower than the media, centred */
const COLUMN = "mx-auto w-full sm:w-[72%] md:w-[62%] md:max-w-[820px]";

/* ---------- small pieces ---------- */
function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-black">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

/* Video: shows its poster, plays muted on a loop while on screen, pauses when scrolled past */
function VideoTile({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="none"
      className="h-full w-full object-cover"
    />
  );
}

function Tile({ item, ratio, alt }: { item: MediaItem; ratio: keyof typeof RATIO; alt: string }) {
  const m = typeof item === "string" ? { src: item } : item;
  const label = m.alt ?? alt;
  const isVideo = /\.(mp4|webm|mov)(\?.*)?$/i.test(m.src);

  return (
    <div className={`${RATIO[ratio]} w-full overflow-hidden rounded-[clamp(10px,1.6vw,22px)] bg-[#e9e9e9]`}>
      {isVideo ? (
        <VideoTile src={m.src} poster={m.poster} alt={label} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.src} alt={label} loading="lazy" draggable={false} className="h-full w-full object-cover" />
      )}
    </div>
  );
}

/* ---------- page ---------- */
export default function CadencePage({ children }: { children?: React.ReactNode }) {
  return (
    <main className={`${font.className} min-h-screen w-full bg-[#fafafa] text-black`}>
      <div className="mx-auto w-full max-w-[1440px] border-x border-black/10 2xl:max-w-[1680px]">
        {/* ================= HEADER ================= */}
        <header className="border-b border-black/10 px-[clamp(12px,3.5vw,48px)] pb-[clamp(1.75rem,3.5vw,3rem)] pt-[clamp(6.5rem,16vw,10rem)]">
          <div className={COLUMN}>
            <h1 className="text-balance break-words text-[clamp(1.875rem,1.2rem+2.4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.045em]">
              {project.title}
            </h1>

            <p className="mt-4 flex gap-4 text-[clamp(0.8125rem,0.75rem+0.2vw,1rem)] leading-none">
              <span>
                <span className="mr-1.5 font-medium text-[#888]">Client</span>
                <span className="font-semibold">{project.client}</span>
              </span>
              <span>
                <span className="mr-1.5 font-medium text-[#888]">Year</span>
                <span className="font-semibold">{project.year}</span>
              </span>
            </p>

            <p className="mt-5 max-w-[58ch] text-[clamp(0.9375rem,0.85rem+0.3vw,1.125rem)] font-medium leading-snug tracking-[-0.01em] text-black/85">
              {project.description}
            </p>

            <p className="mt-6 text-[clamp(0.75rem,0.7rem+0.15vw,0.875rem)] font-medium text-[#777]">
              Scope of Work
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-[#c6d4ea] bg-white px-3.5 py-1.5 text-[clamp(0.75rem,0.7rem+0.15vw,0.875rem)] font-medium leading-tight text-black/80"
                >
                  {s}
                </li>
              ))}
            </ul>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-1.5 text-[clamp(0.9375rem,0.85rem+0.3vw,1.125rem)] font-medium tracking-[-0.01em] transition-opacity hover:opacity-60"
              >
                View Live Site
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                  aria-hidden="true"
                >
                  <path d="M2 8 8 2M3.5 2H8v4.5" />
                </svg>
              </a>
            )}
          </div>
        </header>

        {/* ================= MEDIA BLOCKS ================= */}
        <section
          aria-label="Project media"
          className="px-[clamp(12px,3.5vw,48px)] pb-[clamp(1.75rem,4vw,3.5rem)] pt-[clamp(1.5rem,3.5vw,3rem)]"
        >
          {project.blocks.map((b, i) => {
            const ratio = b.ratio ?? (b.layout === "full" ? "wide" : "landscape");
            const hasCopy = !!(b.heading || b.text);
            return (
              <div
                key={i}
                className={
                  i === 0
                    ? ""
                    : hasCopy
                    ? "mt-[clamp(1.75rem,4.5vw,4rem)]"
                    : "mt-[clamp(6px,0.9vw,12px)]"
                }
              >
                {hasCopy && (
                  <div className={`${COLUMN} mb-[clamp(1.25rem,3.5vw,3rem)]`}>
                    {b.heading && (
                      <h2 className="text-balance text-[clamp(1.25rem,1rem+1.2vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.04em]">
                        {b.heading}
                      </h2>
                    )}
                    {b.text && (
                      <p className="mt-2 text-[clamp(0.875rem,0.8rem+0.3vw,1.0625rem)] font-medium leading-snug tracking-[-0.005em] text-black/80">
                        <Emphasis text={b.text} />
                      </p>
                    )}
                  </div>
                )}

                <div className={`grid gap-[clamp(6px,0.9vw,12px)] ${GRID[b.layout]}`}>
                  {b.media.map((m, mi) => (
                    <Tile
                      key={mi}
                      item={m}
                      ratio={ratio}
                      alt={`${project.title} — image ${i + 1}.${mi + 1}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Divider under the media. Anything you pass as children (testimonial, more projects, etc.) renders below it */}
        <div className="border-t border-black/10">{children}</div>
      </div>
    </main>
  );
}