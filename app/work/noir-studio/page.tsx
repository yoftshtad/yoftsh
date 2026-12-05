'use client'

import { useEffect, useRef, useState } from 'react'
import { ProjectConfig } from '../project-types'

export const projectConfig: ProjectConfig = {
  slug: 'noir-studio',
  name: 'NOIR STUDIO',
  type: 'Digital Experience',
  thumbnail: '/Noir/noir.png',
  description: 'A focused interface system for presenting culture, stories and selected work with clarity.',
}

const heroImage = '/Noir/noir.png'
const detailImages = [
  '/Noir/Dune.png',
  '/Noir/Movies.png',
  
]

const overview = `Noir is a movie and series streaming platform concept designed around a cinematic, immersive viewing experience. The interface combines a dark visual language with rich imagery, smooth navigation, and carefully structured content to make browsing for something to watch feel engaging rather than overwhelming.`

const challenge = `Streaming platforms contain an enormous amount of content, which can make discovering something interesting difficult. At the same time, many interfaces prioritize the amount of information on screen over the actual cinematic experience. The challenge was to design a platform that could organize movies and series clearly while maintaining a strong visual identity that feels appropriate for entertainment.`

const solution = `I designed Noir around a dark, cinematic interface that puts the content itself at the center of the experience. Large artwork, visual hierarchy, focused content sections, and intuitive navigation make it easy to explore movies and series without cluttering the screen. The design also uses atmospheric elements and subtle visual details to create a more immersive experience while keeping the interface practical and easy to navigate.`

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

export default function NoirStudioPage() {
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
        <a href="https://www.figma.com/design/Ql32Pnp80WkEg3ZapW4qWh/Untitled?node-id=0-1&t=df4rWFgGK1T7Pr72-1" target="_blank" rel="noopener noreferrer" className="mt-7 rounded-[2px] bg-primary px-4 py-2 text-[16px] font-semibold leading-none text-primary-foreground transition-transform hover:scale-105">Live Project</a>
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