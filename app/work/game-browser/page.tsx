'use client'

import { useEffect, useRef, useState } from 'react'
import { ProjectConfig } from '../project-types'

export const projectConfig: ProjectConfig = {
  slug: 'game-browser',
  name: 'Game Browser',
  type: 'Figma design/Prototype',
  thumbnail: '/cod/thumbnail.png',
  description: 'A mobile game discovery app for exploring and finding new games.',
}

const heroImage = '/cod/hero.png'
const detailImages = [
  '/cod/mock1.png',
  '/cod/mock2.png',
  '/cod/mock3.png',
  '/cod/last_mockup.png'
  
  
]

const overview = `Game Browser is a mobile game discovery app designed for people who enjoy exploring new games and finding something worth playing. The app brings game discovery into one engaging experience, allowing users to browse different titles, explore game details, and discover games based on their interests.`

const challenge = `With thousands of games available across different platforms and genres, discovering a new game can quickly become overwhelming. Users often have to jump between different websites and platforms to compare games, look through screenshots, check information, and decide what is actually worth their time. The challenge was to create a browsing experience that makes discovering games feel simple, enjoyable, and visually engaging rather than like searching through a database.`

const solution = `I designed a mobile-first experience centered around visual discovery and effortless browsing. Games are presented through a structured interface that makes important information easy to find while still giving the experience a strong visual identity. Clear navigation, organized categories, game previews, and detailed game pages allow users to move naturally from discovering a title to learning more about it, creating a smoother and more enjoyable way to explore games.`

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

export default function GameBrowserPage() {
  const [headerVisible, setHeaderVisible] = useState(false)
  const [detailsVisible, setDetailsVisible] = useState(false)
  const [galleryVisible, setGalleryVisible] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const detailsRef = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLElement>(null)

  useEffect(() => createObserver(headerRef, setHeaderVisible), [])
  useEffect(() => createObserver(detailsRef, setDetailsVisible), [])
  useEffect(() => createObserver(galleryRef, setGalleryVisible), [])

  return (
    <main className="min-h-screen bg-background px-6 pb-12 text-foreground">
      <section ref={headerRef} data-visible={headerVisible ? 'true' : 'false'} className="work-entrance mx-auto flex max-w-[760px] flex-col items-center pt-5 text-center sm:pt-7">
        <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-black/50">{projectConfig.type}</p>
        <h1 className="mt-10 text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.05em]">{projectConfig.name}</h1>
        <p className="mt-10 max-w-[570px] text-[clamp(1.35rem,2.35vw,1.8rem)] font-medium leading-snug tracking-[-0.01em] text-black/50">{projectConfig.description}</p>
        <a href="https://www.figma.com/proto/nZoqqtVm85uTI9hoyzIiRB/Mobile-game-browser?node-id=4048-4&p=f&t=s306UZRRQCkmWqyO-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4009%3A4" target="_blank" rel="noopener noreferrer" className="mt-7 rounded-[2px] bg-primary px-4 py-2 text-[16px] font-semibold leading-none text-primary-foreground transition-transform hover:scale-105">Live Project</a>
        <div className="mt-[60px] aspect-[1.48] w-full overflow-hidden rounded-[9px] bg-muted">
          <img src={heroImage} alt={`${projectConfig.name} project placeholder`} className="h-full w-full object-cover" />
        </div>
      </section>

      <section ref={detailsRef} data-visible={detailsVisible ? 'true' : 'false'} className="work-entrance mx-auto mt-[150px] max-w-[710px] pb-24" aria-label="Project details">
        <div className="space-y-[58px]">
          <article>
            <h2 className="text-[26px] font-medium leading-[1.02] tracking-[-0.05em]">Overview</h2>
            <p className="mt-7 text-[18px] font-medium leading-snug tracking-[-0.01em] text-black/50">{overview}</p>
          </article>
          <article>
            <h2 className="text-[26px] font-medium leading-[1.02] tracking-[-0.05em]">Challenge</h2>
            <p className="mt-7 text-[18px] font-medium leading-snug tracking-[-0.01em] text-black/50">{challenge}</p>
          </article>
          <article>
            <h2 className="text-[26px] font-medium leading-[1.02] tracking-[-0.05em]">Solution</h2>
            <p className="mt-7 text-[18px] font-medium leading-snug tracking-[-0.01em] text-black/50">{solution}</p>
          </article>
        </div>
      </section>

      <section ref={galleryRef} data-visible={galleryVisible ? 'true' : 'false'} className="work-entrance mx-auto mt-[150px] max-w-[710px] pb-24" aria-label="Project gallery">
        <div className="flex flex-col gap-[58px]">
          {detailImages.map((image, index) => (
            <div key={image} className="aspect-[1.48] overflow-hidden rounded-[9px]">
              <img src={image} alt={`${projectConfig.name} project image ${index + 1}`} className="h-full w-full object-contain" />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}