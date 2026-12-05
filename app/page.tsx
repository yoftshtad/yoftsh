'use client'

import { useEffect, useRef, useState } from 'react'
import { ProjectCard } from '@/components/project-card'
import Hero from '@/components/hero'
import { ServicesSection } from '@/components/services-section'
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

      <section ref={workHeaderRef} data-visible={workHeaderVisible ? 'true' : 'false'} className="work-entrance mx-auto max-w-[1220px] px-6 lg:px-6 mb-50" aria-labelledby="selected-work-title">
        <div className="flex flex-col items-center text-center">
          <h2 id="selected-work-title" className="text-[clamp(3.5rem,7vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.05em] text-balance">
            SELECTED WORK
          </h2>
          <p className="mt-8 max-w-[470px] text-[17px] font-medium leading-snug tracking-[-0.01em] text-black/50 sm:text-[18px]">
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

      <section ref={workFirstRowRef} data-visible={workFirstRowVisible ? 'true' : 'false'} className="work-entrance mx-auto max-w-[1220px] px-6 lg:px-6 mb-50">
        <div className="work-grid grid gap-x-4 gap-y-8 md:grid-cols-2">
          {homeFirstRow.map((project) => <ProjectCard key={project.slug} name={project.name} type={project.type} image={project.thumbnail} slug={project.slug} />)}
        </div>
      </section>

      <section ref={workSecondRowRef} data-visible={workSecondRowVisible ? 'true' : 'false'} className="work-entrance mx-auto max-w-[1220px] px-6 lg:px-6 mb-50">
        <div className="work-grid grid gap-x-4 gap-y-8 md:grid-cols-2">
          {homeSecondRow.map((project) => <ProjectCard key={project.slug} name={project.name} type={project.type} image={project.thumbnail} slug={project.slug} />)}
        </div>
      </section>

      <section ref={aboutSectionRef} data-visible={aboutVisible ? 'true' : 'false'} className="work-entrance mx-auto flex max-w-[760px] flex-col items-center px-6 mb-50 text-center" aria-labelledby="about-title">
        <h2 id="about-title" className="text-[clamp(3.5rem,7vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.05em]">
          ABOUT ME
        </h2>
        <div className="entrance-content relative mt-9 w-full max-w-[650px]">
          <p className="relative z-10 mx-auto max-w-[650px] text-[clamp(1.65rem,3vw,2rem)] font-medium leading-snug tracking-[-0.01em]">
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
