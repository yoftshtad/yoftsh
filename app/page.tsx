'use client'

import { useEffect, useRef, useState, forwardRef } from 'react'
import { ProjectCard } from '@/components/project-card'
import Hero from '@/components/hero'
import { projectConfig as luxTransporterConfig } from './work/lux-transporter/page'
import { projectConfig as stJohnConfig } from './work/st-john/page'
import { projectConfig as noirStudioConfig } from './work/noir-studio/page'
import {projectConfig as iqsConfig} from './work/iqs/page'

const homeProjects = [luxTransporterConfig, stJohnConfig, iqsConfig, noirStudioConfig]

const homeFirstRow = homeProjects.slice(0, 2)
const homeSecondRow = homeProjects.slice(2, 4)

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/' },
  { label: 'Work', href: '/' },
  { label: 'Contact', href: '/' },
]

export default function Page() {
  const [workHeaderVisible, setWorkHeaderVisible] = useState(false)
  const [workFirstRowVisible, setWorkFirstRowVisible] = useState(false)
  const [workSecondRowVisible, setWorkSecondRowVisible] = useState(false)
  const [aboutVisible, setAboutVisible] = useState(false)
  const [servicesVisible, setServicesVisible] = useState(false)
  const workHeaderRef = useRef<HTMLElement>(null)
  const workFirstRowRef = useRef<HTMLElement>(null)
  const workSecondRowRef = useRef<HTMLElement>(null)
  const aboutSectionRef = useRef<HTMLElement>(null)
  const servicesSectionRef = useRef<HTMLElement>(null)

  const createObserver = (ref: React.RefObject<HTMLElement | null>, setVisible: (v: boolean) => void) => {
    const section = ref.current
    if (!section) return () => {}

    const rect = section.getBoundingClientRect()
    const isInViewport = rect.top < window.innerHeight && rect.bottom > 0
    if (isInViewport) {
      setVisible(true)
      return () => {}
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }

  useEffect(() => createObserver(workHeaderRef, setWorkHeaderVisible), [])
  useEffect(() => createObserver(workFirstRowRef, setWorkFirstRowVisible), [])
  useEffect(() => createObserver(workSecondRowRef, setWorkSecondRowVisible), [])
  useEffect(() => createObserver(aboutSectionRef, setAboutVisible), [])
  useEffect(() => createObserver(servicesSectionRef, setServicesVisible), [])

  useEffect(() => {
    const header = workHeaderRef.current
    const firstRow = workFirstRowRef.current
    const secondRow = workSecondRowRef.current
    const track = document.querySelector('.client-logo-track')
    const mask = document.querySelector('.client-logo-mask')
    
    const logStyles = () => {
      const checkImages = (ref: React.RefObject<HTMLElement | null>, label: string) => {
        const el = ref.current
        if (!el) return
        const images = el.querySelectorAll('.project-image-reveal')
        images.forEach((img, i) => {
          const cs = window.getComputedStyle(img)
          console.log(`[${label}] Image ${i}:`, {
            clipPath: cs.clipPath,
            opacity: cs.opacity,
            transition: cs.transition,
          })
        })
      }
      
      checkImages(workHeaderRef, 'WorkHeader')
      checkImages(workFirstRowRef, 'WorkFirstRow')
      checkImages(workSecondRowRef, 'WorkSecondRow')
      
      if (track) {
        const cs = window.getComputedStyle(track)
        console.log('[ClientLogos] Track:', {
          animation: cs.animation,
          transform: cs.transform,
          width: cs.width,
        })
      }
      if (mask) {
        const cs = window.getComputedStyle(mask)
        console.log('[ClientLogos] Mask:', {
          width: cs.width,
          overflow: cs.overflow,
        })
      }
    }
    
    logStyles()
    const interval = setInterval(logStyles, 1000)
    return () => clearInterval(interval)
  }, [workHeaderVisible, workFirstRowVisible, workSecondRowVisible, servicesVisible])

  return (
    <>
      <CursorFollower />
      <main className="min-h-screen bg-white text-black">
      <Hero />

      <section ref={workHeaderRef} data-visible={workHeaderVisible ? 'true' : 'false'} className="work-entrance mx-auto mt-[45px] max-w-[1220px] px-6 sm:mt-[65px] lg:px-6 mb-12" aria-labelledby="selected-work-title">
        <div className="flex flex-col items-center text-center">
          <h2 id="selected-work-title" className="font-sans text-[clamp(3.5rem,7vw,5.75rem)] font-black leading-[0.86] tracking-[-0.08em] text-balance">
            SELECTED WORK
          </h2>
          <p className="mt-8 max-w-[470px] text-[17px] font-medium leading-[1.2] tracking-[-0.025em] text-muted-foreground sm:text-[18px]">
            A selection of websites and digital experiences shaped
            <br className="hidden sm:block" /> through design, interaction and thoughtful details.
          </p>
          <a
            href="/work"
            className="mt-5 inline-flex items-center justify-center rounded-[2px] bg-primary px-4 py-2 text-[16px] font-medium leading-none text-primary-foreground transition-transform hover:scale-105"
          >
            View All
          </a>
        </div>
      </section>

      <section ref={workFirstRowRef} data-visible={workFirstRowVisible ? 'true' : 'false'} className="work-entrance mx-auto max-w-[1220px] px-6 pb-12 lg:px-6">
        <div className="work-grid grid gap-x-4 gap-y-8 md:grid-cols-2">
          {homeFirstRow.map((project) => <ProjectCard key={project.slug} name={project.name} type={project.type} image={project.thumbnail} slug={project.slug} />)}
        </div>
      </section>

      <section ref={workSecondRowRef} data-visible={workSecondRowVisible ? 'true' : 'false'} className="work-entrance mx-auto max-w-[1220px] px-6 pb-24 lg:px-6">
        <div className="work-grid grid gap-x-4 gap-y-8 md:grid-cols-2">
          {homeSecondRow.map((project) => <ProjectCard key={project.slug} name={project.name} type={project.type} image={project.thumbnail} slug={project.slug} />)}
        </div>
      </section>

      <section ref={aboutSectionRef} data-visible={aboutVisible ? 'true' : 'false'} className="work-entrance mx-auto mt-[50px] flex max-w-[760px] flex-col items-center px-6 pb-32 text-center sm:mt-[90px]" aria-labelledby="about-title">
        <h2 id="about-title" className="font-sans text-[clamp(3.5rem,7vw,5.75rem)] font-black leading-[0.86] tracking-[-0.08em]">
          ABOUT ME
        </h2>
        <div className="entrance-content relative mt-9 w-full max-w-[650px]">
          <p className="relative z-10 mx-auto max-w-[650px] text-[clamp(1.65rem,3vw,2rem)] font-semibold leading-[1.18] tracking-[-0.045em]">
            I&apos;m a digital designer focused on turning<br className="hidden sm:block" /> ideas into clear, engaging websites. My work<br className="hidden sm:block" /> combines thoughtful layouts, strong visual<br className="hidden sm:block" /> direction and purposeful interaction to create<br className="hidden sm:block" /> experiences <span className="text-accent">that feel simple and refined.</span>
          </p>
          <div className="relative z-0 mx-auto -mt-8 aspect-[0.75] w-[315px] overflow-hidden rounded-[9px] sm:-mt-9">
            <img
              src="/dude.jpeg"
              alt="About page portrait placeholder"
              className="h-full w-full object-cover"
            />
            <a
              href="/"
              className="absolute bottom-4 right-4 rounded-[2px] bg-primary px-4 py-2 text-[16px] font-medium leading-none text-primary-foreground transition-transform hover:scale-105"
            >
              View Résumé
            </a>
          </div>
        </div>
      </section>

      <ServicesSection ref={servicesSectionRef} isVisible={servicesVisible} />
    </main>
    </>
  )
}

function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -40, y: -40 })
  const position = useRef({ x: -40, y: -40 })

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      target.current = { x: event.clientX, y: event.clientY }
    }

    let frame = 0
    const animate = () => {
      position.current.x += (target.current.x - position.current.x) * 0.12
      position.current.y += (target.current.y - position.current.y) * 0.12
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${position.current.x - 8}px, ${position.current.y - 8}px, 0)`
      }
      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    frame = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={dotRef} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-4 rounded-full bg-accent md:block" />
}

const ServicesSection = forwardRef<HTMLElement, { isVisible: boolean }>(
  ({ isVisible }, ref) => {
    /* ---------- small helper for stroke icons ---------- */
    const Icon = ({ children, size = 20, fill = "none", stroke = "currentColor", sw = 2 }: { children?: React.ReactNode; size?: number; fill?: string; stroke?: string; sw?: number }) => (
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
    );

    /* ---------- service icons (white, shown on black circles) ---------- */
    const services = [
      {
        label: "Framer Development",
        icon: (
          <svg width="16" height="20" viewBox="0 0 14 21" fill="currentColor" aria-hidden="true">
            <path d="M0 0h14v7H7zM0 7h7l7 7H7v7l-7-7z" />
          </svg>
        ),
      },
      {
        label: "Brand Design",
        icon: (
          <Icon>
            <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" fill="currentColor" />
            <path d="m5 2 5 5" />
            <path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" fill="currentColor" />
          </Icon>
        ),
      },
      {
        label: "Web Apps",
        icon: (
          <Icon>
            <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
          </Icon>
        ),
      },
      {
        label: "Landing Pages",
        icon: (
          <Icon>
            <rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" />
            <path d="M2 9h20" stroke="#000" />
          </Icon>
        ),
      },
      {
        label: "Motion Graphics",
        icon: (
          <Icon sw={1.8}>
            <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" fill="currentColor" />
            <path d="m14 7 3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9" />
          </Icon>
        ),
      },
      {
        label: "3D Design",
        icon: (
          <Icon sw={1.8}>
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </Icon>
        ),
      },
      {
        label: "UX / UI Consultation",
        icon: (
          <Icon sw={1.8}>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M9 21V9" />
          </Icon>
        ),
      },
    ];

    /* ---------- tech stack icons (approximations — swap for official SVGs if you like) ---------- */
    const stack = [
      {
        name: "Figma",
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
        name: "Framer",
        icon: (
          <svg width="18" height="22" viewBox="0 0 14 21" fill="currentColor" aria-hidden="true">
            <path d="M0 0h14v7H7zM0 7h7l7 7H7v7l-7-7z" />
          </svg>
        ),
      },
      {
        name: "Webflow",
        icon: <span className="text-[26px] font-semibold italic leading-none tracking-tighter">W</span>,
      },
      {
        name: "Raycast",
        icon: (
          <Icon size={22} sw={2.2}>
            <path d="M7 20V4h6a4 4 0 0 1 0 8H7m6 0l4 8" />
          </Icon>
        ),
      },
      {
        name: "Blender",
        icon: (
          <Icon size={24} sw={2}>
            <circle cx="13" cy="13" r="4" />
            <circle cx="13" cy="13" r="1" fill="currentColor" />
            <path d="M3 14h6M7 8h8l4 3" />
          </Icon>
        ),
      },
      {
        name: "Trello",
        icon: (
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
            <rect x="5.5" y="5.5" width="5" height="11" rx="1" fill="#fff" />
            <rect x="13" y="5.5" width="5" height="6.5" rx="1" fill="#fff" />
          </svg>
        ),
      },
      {
        name: "ChatGPT",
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
        name: "Claude",
        icon: (
          <Icon size={24} sw={2.2}>
            <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
          </Icon>
        ),
      },
    ];

    return (
      <section
        ref={ref}
        data-visible={isVisible ? 'true' : 'false'}
        className={`work-entrance mx-auto mt-[12px] max-w-[1220px] px-6 pb-16 sm:mt-[32px] relative min-h-[70vh] w-full text-black font-sans`}
        aria-labelledby="services-title"
      >
        <div className="mx-auto grid min-h-[70vh] max-w-[1220px] grid-cols-1 items-center gap-32 px-6 py-6 md:grid-cols-2 md:px-12">
          {/* ---------- Left: heading + tech stack ---------- */}
          <div>
            <h2 className="max-w-[560px] text-[48px] font-medium leading-[0.98] tracking-[-0.045em] md:text-[64px]">
              <span className="text-[#888]">Services that</span>{" "}
              <span className="text-black">supercharge your business.</span>
            </h2>

            <div className="mt-16">
              <p className="mb-4 text-[15px] font-medium tracking-tight">My tech stack</p>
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
                <span className="text-[22px] font-medium tracking-[-0.03em]">{s.label}</span>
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
