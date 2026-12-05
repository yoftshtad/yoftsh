'use client'

import { forwardRef } from 'react'

/* ---------- small helper for stroke icons ---------- */
const Icon = ({
  children,
  size = 20,
  fill = 'none',
  stroke = 'currentColor',
  sw = 2,
}: {
  children?: React.ReactNode
  size?: number
  fill?: string
  stroke?: string
  sw?: number
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={stroke}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

/* ---------- service icons (white, shown on black circles) ---------- */
const services = [
  {
    label: 'Framer Development',
    icon: (
      <svg width="16" height="20" viewBox="0 0 14 21" fill="currentColor" aria-hidden="true">
        <path d="M0 0h14v7H7zM0 7h7l7 7H7v7l-7-7z" />
      </svg>
    ),
  },
  {
    label: 'Figma Design',
    icon: (
      <Icon size={20} sw={1.8}>
        <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
        <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
        <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
        <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
        <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
      </Icon>
    ),
  },
  {
    label: 'Brand Design',
    icon: (
      <Icon>
        <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" fill="currentColor" />
        <path d="m5 2 5 5" />
        <path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" fill="currentColor" />
      </Icon>
    ),
  },
  {
    label: 'Web Apps',
    icon: (
      <Icon>
        <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
      </Icon>
    ),
  },
  {
    label: 'Landing Pages',
    icon: (
      <Icon>
        <rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" />
        <path d="M2 9h20" stroke="#000" />
      </Icon>
    ),
  },
  {
    label: 'Motion Graphics',
    icon: (
      <Icon sw={1.8}>
        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" fill="currentColor" />
        <path d="m14 7 3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9" />
      </Icon>
    ),
  },
  
  {
    label: 'UX / UI Consultation',
    icon: (
      <Icon sw={1.8}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </Icon>
    ),
  },
]

/* ---------- tech stack icons (approximations — swap for official SVGs if you like) ---------- */
const stack = [
  {
    name: 'Figma',
    icon: (
      <Icon size={22} sw={1.8}>
        <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
        <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
        <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
        <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
        <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
      </Icon>
    ),
  },
  {
    name: 'Framer',
    icon: (
      <svg width="18" height="22" viewBox="0 0 14 21" fill="currentColor" aria-hidden="true">
        <path d="M0 0h14v7H7zM0 7h7l7 7H7v7l-7-7z" />
      </svg>
    ),
  },
  {
    name: 'Webflow',
    icon: <span className="text-[26px] font-medium italic leading-none tracking-[-0.05em]">W</span>,
  },
  {
    name: 'Raycast',
    icon: (
      <Icon size={22} sw={2.2}>
        <path d="M7 20V4h6a4 4 0 0 1 0 8H7m6 0l4 8" />
      </Icon>
    ),
  },
  {
    name: 'Blender',
    icon: (
      <Icon size={24} sw={2}>
        <circle cx="13" cy="13" r="4" />
        <circle cx="13" cy="13" r="1" fill="currentColor" />
        <path d="M3 14h6M7 8h8l4 3" />
      </Icon>
    ),
  },
  {
    name: 'Trello',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
        <rect x="5.5" y="5.5" width="5" height="11" rx="1" fill="#fff" />
        <rect x="13" y="5.5" width="5" height="6.5" rx="1" fill="#fff" />
      </svg>
    ),
  },
  {
    name: 'ChatGPT',
    icon: (
      <Icon size={24} sw={1.6}>
        <g>
          <rect x="7" y="2.5" width="10" height="10" rx="5" transform="rotate(0 12 12)" />
          <rect x="7" y="2.5" width="10" height="10" rx="5" transform="rotate(60 12 12)" />
          <rect x="7" y="2.5" width="10" height="10" rx="5" transform="rotate(120 12 12)" />
          <rect x="7" y="2.5" width="10" height="10" rx="5" transform="rotate(180 12 12)" />
          <rect x="7" y="2.5" width="10" height="10" rx="5" transform="rotate(240 12 12)" />
          <rect x="7" y="2.5" width="10" height="10" rx="5" transform="rotate(300 12 12)" />
        </g>
      </Icon>
    ),
  },
  {
    name: 'Claude',
    icon: (
      <Icon size={24} sw={2.2}>
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
      </Icon>
    ),
  },
]

export const ServicesSection = forwardRef<HTMLElement, { isVisible: boolean }>(
  ({ isVisible }, ref) => {
    return (
      <section
        ref={ref}
        data-visible={isVisible ? 'true' : 'false'}
        className={`work-entrance mx-auto max-w-[1220px] px-6 relative min-h-[70vh] w-full text-black`}
        aria-labelledby="services-title"
      >
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-start gap-32 px-6 py-3 md:grid-cols-2 md:px-12">
          {/* ---------- Left: heading + tech stack ---------- */}
          <div>
            <h2 className="max-w-[560px] text-[48px] font-medium leading-[1.02] tracking-[-0.05em] md:text-[64px]">
              <span className="text-[#888]">Services that</span>{" "}
              <span className="text-black">supercharge your business.</span>
            </h2>

            <div className="mt-16">
              <p className="mb-4 text-[15px] font-medium leading-snug tracking-[-0.01em]">My tech stack</p>
              <ul className="flex flex-wrap gap-4">
                {stack.map((tool) => (
                  <li
                    key={tool.name}
                    title={tool.name}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/[0.06] bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  >
                    {tool.icon}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---------- Right: services list ---------- */}
          <ul className="flex flex-col gap-[34px] md:pl-[12%]">
            {services.map((s) => (
              <li key={s.label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white shadow-[0_8px_12px_rgba(0,0,0,0.3)] ring-1 ring-black">
                  {s.icon}
                </span>
                <span className="text-[22px] font-medium leading-snug tracking-[-0.01em]">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* decorative dot, bottom right */}
        <span className="pointer-events-none absolute bottom-[10%] right-[12%] hidden h-4 w-4 rounded-full bg-[#2b2b2b] md:block" />
      </section>
    )
  }
)
