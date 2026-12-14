import React, { useEffect } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react'
import { type GalleryItem, type Language } from '../data/content'

interface GalleryLightboxProps {
  items: GalleryItem[]
  activeIndex: number | null
  lang: Language
  onClose: () => void
  onChangeIndex: (nextIndex: number) => void
  onRequestLook: (item: GalleryItem) => void
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
  onRequestLook,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const current = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen || activeIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length)
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  if (!isOpen || !current || activeIndex === null) return null

  const goPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length)
  const goNext = () => onChangeIndex((activeIndex + 1) % items.length)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17120F]/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title[lang]}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#FCFBF8] border border-[#E8D9C5] shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFBF8]/90 border border-[#E8D9C5] text-[#2C221B] shadow-sm transition hover:bg-[#3D2B1F] hover:text-[#FCFBF8] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image side */}
        <div className="relative md:col-span-7 bg-[#17120F] aspect-[4/4.3] md:aspect-auto md:min-h-[480px]">
          <img
            src={current.image}
            alt={current.title[lang]}
            className="h-full w-full object-cover"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous look"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFBF8]/85 text-[#2C221B] backdrop-blur-sm shadow transition hover:bg-[#FCFBF8] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next look"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFBF8]/85 text-[#2C221B] backdrop-blur-sm shadow transition hover:bg-[#FCFBF8] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#17120F]/70 backdrop-blur-sm px-3 py-1 text-[11px] font-medium tracking-widest text-[#F6F1E9]">
            {activeIndex + 1} / {items.length}
          </div>
        </div>

        {/* Editorial details side */}
        <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-[#FCFBF8]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F1E9] border border-[#E8D9C5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7342]">
              <Sparkles className="h-3 w-3" />
              {current.finish[lang]}
            </span>

            <h3 className="mt-4 font-serif-editorial text-3xl font-medium leading-tight text-[#2C221B]">
              {current.title[lang]}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#6B5B4E]">
              {current.description[lang]}
            </p>

            <div className="mt-6 pt-5 border-t border-[#EFE7DA] text-xs text-[#6B5B4E] space-y-1.5">
              <p className="font-medium text-[#3D2B1F]">@braziliannails.co • Denver, Colorado</p>
              <p>
                {lang === 'en'
                  ? 'Real client result created with authentic Brazilian cuticle care.'
                  : 'Resultado real realizado com autêntica cutilagem brasileira.'}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => onRequestLook(current)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#3D2B1F] border border-[#C5A572]/60 px-6 py-3.5 text-sm font-medium text-[#FCFBF8] shadow transition hover:bg-[#241811] cursor-pointer"
            >
              <span>{lang === 'en' ? 'Request This Look' : 'Pedir Este Acabamento'}</span>
              <ArrowRight className="h-4 w-4 text-[#DFC498]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
