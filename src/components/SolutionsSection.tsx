import { useRef, useEffect } from 'react'
import omniaThumb from '../assets/omnia-studio-code.jpg'
import kingsMotionThumb from '../assets/kings-motion-ai.jpg'
import kingsPagesThumb from '../assets/kingspages.png'
import espeesPivooThumb from '../assets/espees-pivoo.jpg'
import KingsClipPhoneThumbnail from './KingsClipPhoneThumbnail'

interface SolutionItem {
  id: 'omnia-studio-code' | 'kingsclip' | 'kings-motion-ai' | 'kingspages' | 'espees-pivoo'
  title: string
  tagline: string
  category: string
  description: string
  thumbnail?: string
  href: string
  highlights: string[]
}

const solutions: SolutionItem[] = [
  {
    id: 'omnia-studio-code',
    title: 'Omnia Studio Code',
    tagline: 'Code. Create. Ship.',
    category: 'AI-Native IDE • Developer Tools',
    description:
      'Omnia Studio Code is a modern development environment built on a Rust-core engine with a Deep Context AI Engine to help developers turn ideas into production-ready software — faster. Featuring instant AST indexing (140k LoC/s), a 128k local token context window, and zero-cloud telemetry.',
    thumbnail: omniaThumb,
    href: 'https://techandinnovate.net/omniastudiocode/#',
    highlights: [
      'Instant AST Indexing (140k LoC/s)',
      '128k Local Token Context',
      'Built on Rust-Core Engine',
      'Zero-Cloud Telemetry Mode',
    ],
  },
  {
    id: 'kingsclip',
    title: 'KingsClip',
    tagline: 'The Video Studio Without Limits.',
    category: 'Creative Suite • Desktop & Mobile',
    description:
      'From detailed 4K desktop edits to quick, mobile-friendly social videos, KingsClip brings professional video editing tools into one unified studio. Create Ultra Key green-screen effects, generate AI voiceovers, edit on a 60 FPS multi-track timeline, and export smoothly across desktop and mobile.',
    href: '#',
    highlights: [
      'Zero Latency 60 FPS Playback',
      'Ultra Key & AI Voiceovers',
      'Lightweight 71.2 MB Mobile Engine',
      '100% Watermark-Free',
    ],
  },
  {
    id: 'kings-motion-ai',
    title: 'Kings Motion AI',
    tagline: 'Imagine. Generate. Direct.',
    category: 'Generative AI Platform • Video & Imagery',
    description:
      'Kings Motion AI is an enterprise-grade generative AI platform that empowers creators, designers, and filmmakers to generate photorealistic imagery, cinematic motion video, and edit multi-track timelines seamlessly.',
    thumbnail: kingsMotionThumb,
    href: 'https://techandinnovate.net/kingsmotionai/',
    highlights: [
      'Photorealistic Imagery',
      'Cinematic Motion Video',
      'Nova Pro Prompt Assist',
      'Seamless Timeline Integration',
    ],
  },
  {
    id: 'kingspages',
    title: 'KingsPages',
    tagline: 'Write. Calculate. Present. Diagram.',
    category: 'Unified Collaborative Workspace • Productivity',
    description:
      'Write, calculate, present, diagram and sign off — together, in real time, without leaving the tab. KingsPages replaces four disconnected apps with one workspace your whole team can open in seconds.',
    thumbnail: kingsPagesThumb,
    href: 'https://www.kingspages.com/',
    highlights: [
      'Documents & Spreadsheets',
      'Presentations & Boards',
      'Real-Time Collaboration',
      'All-in-One Tab Workspace',
    ],
  },
  {
    id: 'espees-pivoo',
    title: 'Espees Pivoo',
    tagline: 'Smarter Control. Better Visibility.',
    category: 'All-in-One POS Solution • Commerce',
    description:
      'Pivoo is an all-in-one POS solution built to help you sell smarter, manage faster, and grow your business effortlessly.',
    thumbnail: espeesPivooThumb,
    href: 'https://pivoo.biz/',
    highlights: [
      'Smart Point of Sale',
      'Real-Time Inventory Control',
      'Sales & Growth Analytics',
      'Seamless Business Management',
    ],
  },
]

interface SolutionsSectionProps {
  isStandalonePage?: boolean
  onBackHome?: () => void
}

export default function SolutionsSection({
  isStandalonePage = false,
  onBackHome,
}: SolutionsSectionProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = [headerRef.current, listRef.current].filter(Boolean) as HTMLElement[]
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isStandalonePage])

  return (
    <section
      id="solutions"
      className={`relative overflow-hidden ${
        isStandalonePage
          ? 'min-h-screen pt-32 pb-24 bg-background'
          : 'py-24 bg-background border-t border-outline-variant/20'
      }`}
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #2e5bff 0%, #00f1fe 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-margin-mobile md:px-margin-desktop max-w-container-max relative z-10">
        {/* Back button when viewed as a standalone page */}
        {isStandalonePage && onBackHome && (
          <div className="mb-8">
            <button
              onClick={onBackHome}
              className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Back to Home
            </button>
          </div>
        )}

        {/* Section / Page Header */}
        <div ref={headerRef} className="fade-in-section max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="font-label-md text-label-md text-primary uppercase tracking-widest">
              Our Ecosystem
            </span>
          </div>

          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-xl mb-6 tracking-tight text-on-surface">
            Engineered <span className="gradient-text">Solutions.</span>
          </h2>
          <div className="h-1 w-24 bg-primary mb-6 rounded-full" />
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Explore our flagship products crafted for speed, intelligence, and seamless creator
            workflows. Click on any solution below to launch its dedicated page.
          </p>
        </div>

        {/* Vertical List: Thumbnail Left, Description Right */}
        <div
          ref={listRef}
          className="fade-in-section flex flex-col gap-12"
          style={{ transitionDelay: '150ms' }}
        >
          {solutions.map((solution) => (
            <a
              key={solution.id}
              id={`solution-card-${solution.id}`}
              href={solution.href}
              aria-label={`Open ${solution.title} solution page`}
              className="glass-card rounded-2xl overflow-hidden group block transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(46,91,255,0.22)] focus:outline-none focus:ring-2 focus:ring-primary p-6 md:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column — Project Thumbnail / Interactive Preview */}
                <div className="lg:col-span-6 w-full">
                  {solution.thumbnail ? (
                    <div className="relative rounded-xl overflow-hidden bg-surface-container-lowest border border-white/10 shadow-2xl">
                      <img
                        src={solution.thumbnail}
                        alt={`${solution.title} workspace preview`}
                        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <div className="relative rounded-xl overflow-hidden bg-surface-container-lowest/90 border border-white/10 py-6 px-4 flex items-center justify-center shadow-2xl">
                      {/* Ambient cyan/blue studio glow behind phone frame */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-25"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 50%, rgba(0, 241, 254, 0.35), rgba(46, 91, 255, 0.15) 60%, transparent 100%)',
                        }}
                        aria-hidden="true"
                      />
                      <div className="relative z-10 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                        <KingsClipPhoneThumbnail
                          videoSrc="/media/video/t-reel.jpg"
                          posterSrc="/media/posters/t-reel.jpg"
                          isGif={true}
                          scale={0.95}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column — Project Description & Details */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-surface-container-high/90 border border-white/15 font-label-md text-xs text-primary tracking-wider uppercase">
                      {solution.category}
                    </span>

                    <div className="w-10 h-10 rounded-full bg-surface-container-high/80 border border-white/15 flex items-center justify-center text-on-surface group-hover:bg-primary-container group-hover:text-on-primary-container group-hover:border-primary transition-all duration-300 shrink-0">
                      <span className="material-symbols-outlined text-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        arrow_outward
                      </span>
                    </div>
                  </div>

                  <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface group-hover:text-primary transition-colors duration-300 mb-2">
                    {solution.title}
                  </h3>

                  <p className="font-label-md text-base text-secondary-container mb-5 tracking-wide font-semibold">
                    {solution.tagline}
                  </p>

                  <p className="font-body-lg text-body-md md:text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                    {solution.description}
                  </p>

                  {/* Feature Pills */}
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {solution.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full bg-surface-container-high/80 border border-outline-variant/40 font-label-md text-xs text-on-surface-variant"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* CTA Row */}
                  <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors font-bold">
                      Visit {solution.title}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary group-hover:translate-x-1.5 transition-transform duration-300 font-semibold">
                      Launch Solution
                      <span className="material-symbols-outlined text-base">arrow_forward</span>
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
