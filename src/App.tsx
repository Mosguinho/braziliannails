import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Droplets,
  Gem,
  Gift,
  Globe,
  Heart,
  MapPin,
  Menu,
  Palette,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Wand2,
  X,
} from 'lucide-react'
import { BookingModal } from './components/BookingModal'
import { BrandLogo } from './components/BrandLogo'
import { GalleryLightbox } from './components/GalleryLightbox'
import { InstagramIcon } from './components/InstagramIcon'
import {
  COPY,
  GALLERY_ITEMS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  REVIEWS,
  SERVICES,
  type GalleryItem,
  type Language,
  type ServiceItem,
} from './data/content'

type FilterCategory = 'all' | 'cateye' | 'manicure' | 'bold' | 'pedicure'

const ServiceIcon: React.FC<{ name: ServiceItem['iconName'] }> = ({ name }) => {
  const cls = 'h-4 w-4 text-[#9E7342]'
  switch (name) {
    case 'sparkles':
      return <Sparkles className={cls} />
    case 'gem':
      return <Gem className={cls} />
    case 'wand':
      return <Wand2 className={cls} />
    case 'heart':
      return <Heart className={cls} />
    case 'shield':
      return <ShieldCheck className={cls} />
    case 'palette':
      return <Palette className={cls} />
  }
}

export function App() {
  const [lang, setLang] = useState<Language>('en')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showMobileBar, setShowMobileBar] = useState(false)
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all')

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Booking Modal state
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined)
  const [bookingStyle, setBookingStyle] = useState<string | undefined>(undefined)

  const t = COPY[lang]

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setShowMobileBar(y > 420)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const filteredGallery = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  const openBooking = (serviceId?: string, styleName?: string) => {
    setBookingServiceId(serviceId)
    setBookingStyle(styleName ?? '')
    setBookingOpen(true)
    setMobileMenuOpen(false)
  }

  const handleRequestLook = (item: GalleryItem) => {
    setLightboxIndex(null)
    const suggestedService =
      item.category === 'cateye'
        ? 'velvet-cateye'
        : item.category === 'pedicure'
          ? 'brazilian-pedicure'
          : 'gel-polish'
    openBooking(suggestedService, item.title[lang])
  }

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#foot-rescue', label: t.nav.footRescue },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#about', label: t.nav.about },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ]

  const trustIcons = [Sparkles, ShieldCheck, Heart, Droplets]
  const pillarIcons = [Award, Sparkles, Heart, Wand2]

  return (
    <div id="home" className="min-h-screen bg-[#FCFBF8] text-[#3D2B1F]">
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#241811] text-[#F6F1E9] text-[11px] sm:text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DFC498]" />
            <span className="truncate tracking-wide text-[#EFE7DA]">{t.announcement}</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <span className="hidden md:inline text-[#DFC498] tracking-wide">
              {t.announcementRight}
            </span>

            {/* EN / PT Bilingual Switcher */}
            <div
              className="inline-flex items-center rounded-full border border-[#C5A572]/40 bg-[#3D2B1F]/70 p-0.5 text-[10px] font-semibold tracking-wider"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#C5A572] text-[#17120F]'
                    : 'text-[#EFE7DA]/80 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('pt')}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  lang === 'pt'
                    ? 'bg-[#C5A572] text-[#17120F]'
                    : 'text-[#EFE7DA]/80 hover:text-white'
                }`}
              >
                PT
              </button>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#EFE7DA] hover:text-[#DFC498] transition"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Sticky Editorial Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FCFBF8]/95 backdrop-blur-md border-b border-[#E8D9C5]/80 shadow-[0_6px_30px_-14px_rgba(61,43,31,0.12)] py-3'
            : 'bg-[#FCFBF8]/90 backdrop-blur-sm border-b border-[#EFE7DA] py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#home" aria-label="Brazilian Nail Studio Home">
            <BrandLogo variant="horizontal" />
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium tracking-wide text-[#4E3B2E] hover:text-[#9E7342] transition relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#C5A572] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#2C221B] border border-[#C5A572]/60 pl-5 pr-2 py-2 text-xs font-medium tracking-wide text-[#FCFBF8] shadow-sm transition hover:bg-[#17120F] hover:border-[#DFC498] cursor-pointer"
            >
              <span>{t.nav.book}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C5A572]/20 text-[#DFC498]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full border border-[#E8D9C5] bg-[#F6F1E9] text-[#2C221B] transition hover:bg-[#EFE7DA] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#17120F]/55 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="ml-auto flex h-full w-[86%] max-w-sm flex-col justify-between bg-[#FCFBF8] border-l border-[#E8D9C5] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#EFE7DA]">
                <BrandLogo variant="horizontal" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D9C5] bg-[#F6F1E9] text-[#2C221B] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#F6F1E9] border border-[#E8D9C5] px-4 py-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#6B5B4E]">
                  <Globe className="h-4 w-4 text-[#9E7342]" />
                  {lang === 'en' ? 'Language' : 'Idioma'}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#3D2B1F] text-[#FCFBF8]'
                        : 'bg-[#FCFBF8] text-[#6B5B4E]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('pt')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                      lang === 'pt'
                        ? 'bg-[#3D2B1F] text-[#FCFBF8]'
                        : 'bg-[#FCFBF8] text-[#6B5B4E]'
                    }`}
                  >
                    Português
                  </button>
                </div>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-[#EFE7DA]">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 font-serif-editorial text-2xl font-medium text-[#2C221B] hover:text-[#9E7342] transition flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#C5A572]" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-5 border-t border-[#EFE7DA]">
              <button
                type="button"
                onClick={() => openBooking()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#3D2B1F] border border-[#C5A572]/60 px-6 py-3.5 text-sm font-medium text-[#FCFBF8] shadow cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#DFC498]" />
                <span>{t.nav.book}</span>
              </button>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#E8D9C5] bg-[#F6F1E9] px-6 py-3 text-xs font-medium text-[#3D2B1F]"
              >
                <InstagramIcon className="h-4 w-4 text-[#9E7342]" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 3. Hero Section — Editorial Luxury Split */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F6F1E9] via-[#F8F4ED] to-[#FCFBF8]">
        {/* Soft champagne glow backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-[#E8D9C5]/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 h-[360px] w-[360px] rounded-full bg-[#C5A572]/12 blur-3xl"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-6 relative z-10 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A572]/45 bg-[#FCFBF8]/80 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E7342]">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A572]" />
                <span>{t.hero.eyebrow}</span>
              </div>

              <h1 className="mt-5 font-serif-editorial text-[3.1rem] sm:text-[4.2rem] lg:text-[4.8rem] font-medium leading-[1.02] tracking-[-0.015em] text-[#241811]">
                {t.hero.titleLine1}
                <span className="block italic font-normal gold-shimmer-text mt-1">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#6B5B4E]">
                {t.hero.subtitle}
              </p>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center justify-center sm:justify-between gap-3 rounded-full bg-[#2C221B] border border-[#C5A572]/70 pl-7 pr-2.5 py-2.5 text-sm font-medium text-[#FCFBF8] shadow-[0_14px_30px_-10px_rgba(36,24,17,0.45)] transition hover:bg-[#17120F] hover:scale-[1.01] cursor-pointer"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C5A572]/20 text-[#DFC498]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                <a
                  href="#gallery"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#D8C5AA] bg-[#FCFBF8]/85 px-6 py-3.5 text-sm font-medium text-[#3D2B1F] transition hover:border-[#C5A572] hover:bg-[#EFE7DA]/70"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#C5A572] text-[#9E7342]">
                    <Sparkles className="h-3 w-3" />
                  </span>
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              {/* Bio Pill Strip matching Instagram Identity */}
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-[#6B5B4E]">
                <span>Manicure</span>
                <span className="text-[#C5A572]">•</span>
                <span>Pedicure</span>
                <span className="text-[#C5A572]">•</span>
                <span>Velvet Cat-Eye Gel</span>
                <span className="text-[#C5A572]">•</span>
                <span>Foot Rescue</span>
              </div>
            </div>

            {/* Right Editorial Photography Showcase */}
            <div className="lg:col-span-6 relative">
              {/* Handwritten editorial accent like Nailé reference */}
              <div className="hidden sm:block absolute -top-6 right-2 z-20 rotate-[4deg] text-right pointer-events-none select-none">
                <p className="font-script-accent text-2xl lg:text-[1.75rem] leading-tight text-[#8C6639]">
                  {t.hero.scriptNote}
                </p>
              </div>

              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Main Arch / Editorial Frame */}
                <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[#E8D9C5] bg-[#EFE7DA] p-2.5 luxury-shadow">
                  <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] aspect-[4/4.35]">
                    <img
                      src="/images/oxblood-burgundy-gel.jpg"
                      alt="Sheer Rose Velvet Cat-Eye Brazilian Manicure by Brazilian Nails Co. Denver"
                      className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
                    />
                    {/* Soft luxury edge vignette */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241811]/35 via-transparent to-transparent" />

                    {/* Studio Verified Pill at Bottom-Right (zero overlap with upper-left inset) */}
                    <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 rounded-2xl bg-[#FCFBF8]/94 backdrop-blur-md border border-[#E8D9C5] px-4 py-3 shadow-lg flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3D2B1F] text-[#DFC498] font-serif-editorial text-lg font-semibold">
                        BN
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-semibold text-[#2C221B] truncate">
                            {t.hero.studioBadgeTitle}
                          </p>
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#9E7342]">
                            <Star className="h-3 w-3 fill-[#C5A572] text-[#C5A572]" />
                            5.0
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B5B4E] truncate">
                          {t.hero.studioBadgeSub}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overlapping Editorial Mini Card (Amber Cat-Eye — positioned top-left for clean balance) */}
                <div className="hidden sm:block absolute -left-7 top-10 z-20 w-36 overflow-hidden rounded-2xl border-4 border-[#FCFBF8] bg-[#FCFBF8] shadow-xl animate-subtle-float">
                  <img
                    src="/images/amber-copper-cateye.jpg"
                    alt="Warm Amber Gold Velvet Cat-Eye Manicure"
                    className="h-36 w-full object-cover"
                  />
                  <div className="bg-[#FCFBF8] px-2.5 py-1.5 text-center">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E7342]">
                      Velvet Cat-Eye
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Trust Bar (Inspired by Nailé Hero Footer) */}
          <div className="mt-12 lg:mt-16 pt-8 border-t border-[#E8D9C5] grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {t.hero.trust.map((item, idx) => {
              const Icon = trustIcons[idx]
              return (
                <div key={item.title} className="flex items-start sm:items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A572]/50 bg-[#FCFBF8] text-[#9E7342] shadow-xs">
                    <Icon className="h-5 w-5 stroke-[1.6]" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#2C221B] leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-[#6B5B4E] leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Services Section — "Nail Care, Perfected" */}
      <section id="services" className="py-16 sm:py-24 bg-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#B8935E]">
                {t.services.eyebrow}
              </p>
              <h2 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-medium text-[#241811]">
                {t.services.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6B5B4E]">
                {t.services.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openBooking()}
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3D2B1F] hover:text-[#9E7342] transition group cursor-pointer"
            >
              <span>{t.services.viewAll}</span>
              <ArrowRight className="h-4 w-4 text-[#C5A572] transition group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EFE7DA] bg-[#FCFBF8] transition-all duration-300 hover:border-[#C5A572]/70 hover:-translate-y-1 luxury-shadow-sm"
              >
                {/* Service Real Photo */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE7DA]">
                  <img
                    src={service.image}
                    alt={service.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {service.tag && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#241811]/85 backdrop-blur-sm border border-[#C5A572]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DFC498]">
                      {service.tag[lang]}
                    </span>
                  )}
                  <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#FCFBF8]/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#3D2B1F]">
                    <Clock className="h-3 w-3 text-[#9E7342]" />
                    {service.duration[lang]}
                  </span>
                </div>

                {/* Overlapping Champagne Icon Medallion (inspired by Ref 1 + Ref 2) */}
                <div className="relative px-6 pt-8 pb-6 flex-1 flex flex-col justify-between">
                  <div className="absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FCFBF8] bg-[#F6F1E9] shadow-md ring-1 ring-[#C5A572]/45">
                    <ServiceIcon name={service.iconName} />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B8935E]">
                      {service.subtitle[lang]}
                    </p>
                    <h3 className="mt-1 font-serif-editorial text-2xl font-semibold text-[#241811]">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B5B4E]">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EFE7DA]">
                    <button
                      type="button"
                      onClick={() => openBooking(service.id)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3D2B1F] group-hover:text-[#9E7342] transition cursor-pointer"
                    >
                      <span>{t.services.bookAction}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C5A572] transition group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About & Why Choose Us — "More Than Just a Nail Studio" */}
      <section
        id="about"
        className="py-16 sm:py-24 bg-[#F6F1E9] border-y border-[#E8D9C5]/70 relative overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Real Studio Work Collage + Authentic Brand Philosophy */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-xl lg:max-w-none pb-8 sm:pb-12">
                <div className="overflow-hidden rounded-[2rem] border border-[#E8D9C5] bg-[#FCFBF8] p-2.5 luxury-shadow">
                  <div className="overflow-hidden rounded-[1.5rem] aspect-[4/4.3]">
                    <img
                      src="/images/burgundy-gold-leaf.jpg"
                      alt="Espresso Starlight Gel Manicure by Brazilian Nails Co."
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Overlapping Cozy Pedicure Inset (top-right, clear of quote card) */}
                <div className="hidden sm:block absolute -right-4 -top-6 z-20 w-44 overflow-hidden rounded-2xl border-4 border-[#FCFBF8] bg-[#FCFBF8] shadow-xl">
                  <img
                    src="/images/pearl-pedicure.jpg"
                    alt="Glazed Pearl Pedicure in Cozy Shearling Slippers"
                    loading="lazy"
                    className="h-40 w-full object-cover"
                  />
                </div>

                {/* Authentic Philosophy Quote Card (Oct 16 Reel — bottom-left, zero collision) */}
                <div className="mt-5 sm:mt-0 sm:absolute sm:-left-4 sm:bottom-0 z-20 max-w-md rounded-2xl border border-[#C5A572]/50 bg-[#FCFBF8]/96 backdrop-blur-md p-5 shadow-lg">
                  <Quote className="h-5 w-5 text-[#C5A572] mb-2" />
                  <p className="font-serif-editorial italic text-base sm:text-lg leading-snug text-[#2C221B]">
                    {t.about.quote}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7342]">
                    {t.about.quoteAuthor}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Value Pillars */}
            <div className="lg:col-span-6 relative">
              {/* Handwritten margin accent */}
              <div className="hidden xl:block absolute -top-4 right-0 rotate-[6deg] pointer-events-none select-none">
                <p className="font-script-accent text-2xl text-[#8C6639] leading-tight text-right">
                  {t.about.scriptNote}
                </p>
              </div>

              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#B8935E]">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-medium leading-[1.08] text-[#241811]">
                {t.about.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6B5B4E]">
                {t.about.lead}
              </p>

              {/* 2x2 Pillars Grid (Inspired by Nailé) */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.about.pillars.map((pillar, idx) => {
                  const Icon = pillarIcons[idx]
                  return (
                    <div key={pillar.title} className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE7DA] border border-[#C5A572]/45 text-[#9E7342]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-[#2C221B]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#6B5B4E]">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E8D9C5] border border-[#C5A572]/60 px-7 py-3.5 text-sm font-semibold text-[#2C221B] shadow-xs transition hover:bg-[#3D2B1F] hover:text-[#FCFBF8] cursor-pointer"
                >
                  <span>{t.about.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dark Espresso Contrast Banner — Colorado Foot Rescue Protocol (Inspired by Ref 1 Dark Banner + @braziliannails.co Protocolo Highlight) */}
      <section id="foot-rescue" className="py-14 sm:py-20 bg-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#1D140F] border border-[#C5A572]/40 shadow-2xl">
            {/* Subtle warm gold radial accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#C5A572]/15 blur-3xl"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Dark Luxury Editorial Content */}
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A572]/50 bg-[#C5A572]/12 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFC498]">
                  <Sparkles className="h-3 w-3" />
                  {t.footRescue.badge}
                </span>

                <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.04] text-[#FCFBF8]">
                  {t.footRescue.title}{' '}
                  <span className="block italic font-normal text-[#DFC498] text-3xl sm:text-4xl mt-1">
                    {t.footRescue.titleAccent}
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#EFE7DA]/80">
                  {t.footRescue.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {t.footRescue.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm text-[#F6F1E9]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A572]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-script-accent text-2xl text-[#DFC498]">
                  {t.footRescue.scriptQuote}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking('foot-rescue')}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D5B582] to-[#B8935E] px-7 py-3.5 text-sm font-semibold text-[#17120F] shadow-lg transition hover:brightness-110 cursor-pointer"
                  >
                    <span>{t.footRescue.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-[#EFE7DA]/65">{t.footRescue.note}</span>
                </div>
              </div>

              {/* Right Atmospheric Foot Care Photography */}
              <div className="lg:col-span-5 relative h-72 sm:h-96 lg:h-full min-h-[340px]">
                <img
                  src="/images/pearl-pedicure.jpg"
                  alt="Colorado Luxury Glazed Pearl Pedicure and Foot Care"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1D140F] via-[#1D140F]/35 to-transparent" />

                {/* Floating Foot Rescue Treatment Preview */}
                <div className="absolute bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-[#241811]/90 backdrop-blur-md border border-[#C5A572]/45 p-2.5 pr-4 shadow-xl">
                  <img
                    src="/images/foot-rescue-spa.jpg"
                    alt="Foot Rescue High-Frequency Therapy"
                    loading="lazy"
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC498]">
                      Denver, CO
                    </p>
                    <p className="font-serif-editorial text-lg text-[#FCFBF8] leading-tight">
                      Foot Rescue ✨
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Work Gallery — "Nail Art That Speaks" */}
      <section id="gallery" className="py-16 sm:py-24 bg-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#B8935E]">
                {t.gallery.eyebrow}
              </p>
              <h2 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-medium text-[#241811]">
                {t.gallery.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6B5B4E]">
                {t.gallery.subtitle}
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#E8D9C5] bg-[#F6F1E9] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#3D2B1F] transition hover:border-[#C5A572] hover:bg-[#EFE7DA]"
            >
              <InstagramIcon className="h-4 w-4 text-[#9E7342]" />
              <span>{t.gallery.instagramLink}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C5A572]" />
            </a>
          </div>

          {/* Interactive Filter Pills */}
          <div className="mt-8 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
            {(Object.keys(t.gallery.filters) as FilterCategory[]).map((key) => {
              const active = activeFilter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition cursor-pointer ${
                    active
                      ? 'bg-[#3D2B1F] text-[#FCFBF8] border border-[#C5A572]/60 shadow-sm'
                      : 'bg-[#F6F1E9] text-[#6B5B4E] border border-[#E8D9C5] hover:border-[#C5A572] hover:text-[#2C221B]'
                  }`}
                >
                  {t.gallery.filters[key]}
                </button>
              )
            })}
          </div>

          {/* Real Instagram Portfolio Grid */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#EFE7DA] bg-[#EFE7DA] aspect-[4/4.5] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C5A572]"
              >
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17120F]/90 via-[#17120F]/35 to-transparent opacity-95 group-hover:from-[#17120F]/95 transition-opacity duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 transition-transform duration-300">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E6CD9E] drop-shadow-xs">
                    {item.finish[lang]}
                  </span>
                  <p className="mt-0.5 font-serif-editorial text-base sm:text-lg font-medium text-[#FCFBF8] leading-snug drop-shadow-xs">
                    {item.title[lang]}
                  </p>
                  <span className="mt-1 hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#EFE7DA]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>{t.gallery.tapHint}</span>
                    <ArrowRight className="h-3 w-3 text-[#DFC498]" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Luxury Gift Voucher Editorial Band (Inspired by Nailé "Pamper. Save. Shine.") */}
      <section className="py-10 sm:py-16 bg-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-r from-[#EFE7DA] via-[#F4ECE0] to-[#EADCC8] border border-[#E0CEB5] luxury-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 relative z-10">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7342]">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{t.giftVoucher.eyebrow}</span>
                </div>

                <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-medium text-[#241811] leading-tight">
                  {t.giftVoucher.title}
                </h2>

                <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#5D4C40]">
                  {t.giftVoucher.description}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking('gift-voucher')}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#241811] border border-[#C5A572]/60 px-7 py-3.5 text-sm font-medium text-[#FCFBF8] shadow-md transition hover:bg-[#3D2B1F] cursor-pointer"
                  >
                    <span>{t.giftVoucher.cta}</span>
                    <ArrowRight className="h-4 w-4 text-[#DFC498]" />
                  </button>
                  <span className="text-xs font-medium text-[#7A6656]">
                    {t.giftVoucher.badge}
                  </span>
                </div>
              </div>

              {/* Right Official Gold-Ribbon Gift Voucher Photo (tightly cropped to voucher + bow, excluding lower IG caption) */}
              <div className="lg:col-span-5 relative h-64 sm:h-72 lg:h-[370px] overflow-hidden">
                <img
                  src="/images/gift-voucher.jpg"
                  alt="Official Brazilian Nails Co. Gold Ribbon Gift Voucher"
                  loading="lazy"
                  className="h-[145%] w-full object-cover object-[50%_28%] -translate-y-[8%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#EADCC8] via-transparent to-transparent opacity-65" />

                {/* Handwritten Note like Nailé Reference */}
                <div className="absolute bottom-4 right-5 rounded-xl bg-[#FCFBF8]/90 backdrop-blur-sm border border-[#E8D9C5] px-3.5 py-2 shadow-sm rotate-[-2deg]">
                  <p className="font-script-accent text-xl text-[#8C6639] leading-none">
                    {t.giftVoucher.scriptNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Client Reviews — "Real Clients. Beautiful Nails." */}
      <section id="reviews" className="py-16 sm:py-24 bg-[#F6F1E9]/70 border-t border-[#EFE7DA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#B8935E]">
              {t.reviews.eyebrow}
            </p>
            <h2 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-medium text-[#241811]">
              {t.reviews.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6B5B4E]">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E8D9C5] bg-[#FCFBF8] p-7 luxury-shadow-sm transition hover:border-[#C5A572]/70"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#C5A572]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#C5A572]" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-[#E8D9C5]" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#4A3B31]">
                    {review.quote[lang]}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EFE7DA] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE7DA] border border-[#C5A572]/50 font-serif-editorial text-base font-semibold text-[#3D2B1F]">
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2C221B] leading-tight">
                        {review.author}
                      </p>
                      <p className="text-[11px] text-[#6B5B4E] mt-0.5">
                        {review.handle?.[lang]} • {review.location}
                      </p>
                    </div>
                  </div>
                  {review.verifiedInstagram && (
                    <span
                      title="Verified Instagram Client"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F1E9] text-[#9E7342]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3D2B1F] hover:text-[#9E7342] transition"
            >
              <InstagramIcon className="h-4 w-4 text-[#C5A572]" />
              <span>{t.reviews.highlightCta}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#C5A572]" />
            </a>
          </div>
        </div>
      </section>

      {/* 10. Final CTA Banner */}
      <section className="py-14 sm:py-20 bg-[#FCFBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#2C221B] border border-[#C5A572]/45 px-6 py-12 sm:px-14 sm:py-16 text-center shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 20%, #DFC498 0%, transparent 45%), radial-gradient(circle at 80% 80%, #C5A572 0%, transparent 45%)',
              }}
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#DFC498]">
                {t.ctaBanner.eyebrow}
              </p>
              <h2 className="mt-3 font-serif-editorial text-3xl sm:text-5xl font-medium text-[#FCFBF8] leading-tight">
                {t.ctaBanner.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#EFE7DA]/80">
                {t.ctaBanner.subtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#DFC498] to-[#C5A572] px-8 py-4 text-sm font-semibold text-[#17120F] shadow-lg transition hover:brightness-105 cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{t.ctaBanner.primary}</span>
                </button>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A572]/60 bg-transparent px-7 py-4 text-sm font-medium text-[#FCFBF8] transition hover:bg-[#FCFBF8]/10"
                >
                  <InstagramIcon className="h-4 w-4 text-[#DFC498]" />
                  <span>{t.ctaBanner.secondary}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Editorial Multi-Column Footer (Inspired by Nailé Footer + Official BN Emblem) */}
      <footer
        id="contact"
        className="bg-[#F6F1E9] border-t border-[#E8D9C5] pt-16 pb-28 md:pb-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E8D9C5]">
            {/* Brand Emblem Column */}
            <div className="lg:col-span-4 flex flex-col items-start">
              <BrandLogo variant="emblem" />
              <p className="mt-4 font-serif-editorial italic text-lg text-[#4E3B2E]">
                ✨ {t.footer.tagline}
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Brazilian Nails Co."
                  className="inline-flex items-center gap-2 rounded-full border border-[#C5A572]/60 bg-[#FCFBF8] px-4 py-2 text-xs font-semibold text-[#3D2B1F] transition hover:bg-[#3D2B1F] hover:text-[#FCFBF8]"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#9E7342]" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#2C221B]">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B5B4E]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#9E7342] transition">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#2C221B]">
                {t.footer.ourServices}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B5B4E]">
                {SERVICES.map((svc) => (
                  <li key={svc.id}>
                    <button
                      type="button"
                      onClick={() => openBooking(svc.id)}
                      className="hover:text-[#9E7342] transition text-left cursor-pointer"
                    >
                      {svc.title[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Studio Contact & Handwritten Accent */}
            <div className="lg:col-span-3 flex flex-col justify-between">
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#2C221B]">
                  {t.footer.contactTitle}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[#6B5B4E]">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#9E7342] mt-0.5" />
                    <span>{t.footer.location}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#9E7342] mt-0.5" />
                    <span>{t.footer.hours}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <InstagramIcon className="h-4 w-4 shrink-0 text-[#9E7342] mt-0.5" />
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#9E7342] transition underline decoration-[#C5A572]/60 underline-offset-4"
                    >
                      {t.footer.bookingNote}
                    </a>
                  </li>
                </ul>
              </div>

              <p className="mt-8 font-script-accent text-2xl text-[#8C6639] rotate-[-2deg] select-none">
                {t.footer.scriptNote}
              </p>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B5B4E]">
            <p>
              © {new Date().getFullYear()} Brazilian Nails Co. — Denver, Colorado.{' '}
              {t.footer.rights}
            </p>
            <p className="text-[#9E7342]">{t.footer.originBadge}</p>
          </div>
        </div>
      </footer>

      {/* 12. Dedicated Sticky Mobile Bottom Action Bar (1-Thumb Mobile UX) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 md:hidden px-4 pb-4 pt-2 pointer-events-none transition-all duration-300 ${
          showMobileBar ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        <div className="pointer-events-auto mx-auto max-w-md rounded-full bg-[#241811]/95 backdrop-blur-md border border-[#C5A572]/55 p-1.5 shadow-2xl flex items-center gap-2">
          <button
            type="button"
            onClick={() => openBooking()}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFC498] to-[#C5A572] px-5 py-3 text-xs font-semibold tracking-wide text-[#17120F] cursor-pointer"
          >
            <Calendar className="h-4 w-4" />
            <span>{t.mobileBar.book}</span>
          </button>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C5A572]/50 bg-[#3D2B1F] px-4 py-3 text-xs font-medium text-[#FCFBF8]"
          >
            <InstagramIcon className="h-4 w-4 text-[#DFC498]" />
            <span>{t.mobileBar.instagram}</span>
          </a>
        </div>
      </div>

      {/* Interactive Lightbox for Real Instagram Portfolio */}
      <GalleryLightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        lang={lang}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
        onRequestLook={handleRequestLook}
      />

      {/* Interactive Booking Modal */}
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
        initialServiceId={bookingServiceId}
        initialStyle={bookingStyle}
      />
    </div>
  )
}

export default App
