'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Inter_Tight } from 'next/font/google'

const font = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600'] })

const WORDS = ['build', 'create']

const menu = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
]

/* ---------- icons ---------- */
const Svg = ({ children, size = 16, fill = 'none', sw = 2 }: { children?: React.ReactNode; size?: number; fill?: string; sw?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

const XLogo = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const socials = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <Svg>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </Svg>
    ),
  },
  {
    name: 'Dribbble',
    href: '#',
    icon: (
      <Svg sw={1.8}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 3.5c3 3 5 6 6 9M3.5 10.5c4 .5 8-.5 11-3M9 20.5c.5-4 3-7.5 7.5-9" />
      </Svg>
    ),
  },
  {
    name: 'Behance',
    href: '#',
    icon: <span className="text-[9px] font-bold leading-none">Bē</span>,
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <Svg sw={2.2}>
        <path d="M7 10v7M7 7v.01M11 17v-7M11 13a3 3 0 0 1 6 0v4" />
      </Svg>
    ),
  },
]

/* ---------- rotating word with blur transition ---------- */
function RotatingWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="relative inline-block h-[1em] w-[3.2em] align-top" aria-hidden="true">
      {WORDS.map((w, i) => {
        const active = i === index
        return (
          <span
            key={w}
            className="absolute left-0 top-0 text-[#8a8a8a] transition-all duration-700 ease-out"
            style={{
              opacity: active ? 1 : 0,
              filter: active ? 'blur(0px)' : 'blur(8px)',
              transform: active ? 'translateY(0)' : 'translateY(-60%)',
            }}
          >
            {w}
          </span>
        )
      })}
    </span>
  )
}

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className={`${font.className} relative w-full overflow-hidden bg-black text-white`}
    >
      <div className="mx-auto max-w-[992px] px-6 pt-24">
        {/* ---------- Heading ---------- */}
        <h2 className="text-[44px] font-medium leading-[1.02] tracking-[-0.05em] md:text-[72px]">
          <span className="sr-only">Let’s build incredible work together.</span>
          <span aria-hidden="true">
            <span className="block">
              Let’s <RotatingWord />
            </span>
            <span className="block text-[#8a8a8a]">incredible work together.</span>
          </span>
        </h2>

        {/* ---------- Contact row ---------- */}
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-[14px] font-medium leading-snug tracking-[-0.01em] text-[#8a8a8a]">Email</p>
            <a
              href="mailto:joseph@launchnow.design"
              className="mt-2 block text-[18px] font-medium leading-snug tracking-[-0.01em] hover:opacity-70"
            >
              yoftahetadele1@gmail.com
            </a>
          </div>

          <div>
            <p className="text-[14px] font-medium leading-snug tracking-[-0.01em] text-[#8a8a8a]">Call Me</p>
            <a href="#book" className="mt-2 block text-[18px] font-medium leading-snug tracking-[-0.01em] hover:opacity-70">
              +251 956 262 290
            </a>
          </div>

          <div>
            <p className="text-[14px] font-medium leading-snug tracking-[-0.01em] text-[#8a8a8a]">Social</p>
            <div className="mt-2 flex items-center gap-2">
              <a
                href="#"
                aria-label="X (Twitter)"
                className="flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[12px] font-semibold text-black"
              >
                <XLogo />
                1,214
              </a>
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Divider + menu ---------- */}
        <hr className="mt-10 border-t border-white/20" />

        <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-medium leading-snug tracking-[-0.01em] text-[#8a8a8a]">Menu</p>
            <ul className="mt-4 flex gap-2.5">
              {menu.map((m) => (
                <li key={m.label}>
                  <Link href={m.href} className="text-[13px] font-medium hover:opacity-70">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[13px] font-medium leading-snug tracking-[-0.01em] text-[#bdbdbd]">© 2026 Yoftahe Tadele</p>
        </div>
      </div>

      {/* ---------- Giant name, centered ---------- */}
      <div className="mx-auto mt-20 h-[150px] max-w-[992px] px-6 md:h-[190px] flex items-center justify-center">
        <p
          className="select-none text-center font-medium uppercase leading-[1.02] tracking-[-0.05em]"
          style={{
            fontSize: 'clamp(120px, 24vw, 340px)',
          }}
        >
          Yoftahe
        </p>
      </div>

      {/* ---------- Floating contact pill ---------- */}
      <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 min-w-[260px] rounded-full border border-white/40 bg-gradient-to-r from-[#bdbdbd]/90 to-[#8f8f8f]/70 py-2 pl-6 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="leading-tight">
          <p className="text-[14px] font-medium leading-[1.02] tracking-[-0.05em] text-black">Speak to me</p>
          <p className="hidden sm:block text-[12px] font-medium leading-snug tracking-[-0.01em] text-black/55">Email or book a call</p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="mailto:joseph@launchnow.design"
            aria-label="Send an email"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-[0_4px_10px_rgba(0,0,0,0.4)] transition-transform hover:scale-105"
          >
            <Svg size={20} fill="currentColor" sw={1.5}>
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" stroke="#000" />
            </Svg>
          </a>
          <a
            href="#book"
            aria-label="Book a call"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-[0_4px_10px_rgba(0,0,0,0.25)] transition-transform hover:scale-105"
          >
            <Svg size={20} fill="currentColor" sw={1.5}>
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M8 2v4M16 2v4" />
              <path d="M3 10h18" stroke="#fff" />
            </Svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
