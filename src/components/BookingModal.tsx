import React, { useEffect, useMemo, useState } from 'react'
import { Check, Copy, Sparkles, X } from 'lucide-react'
import { COPY, INSTAGRAM_URL, SERVICES, type Language } from '../data/content'
import { BrandLogo } from './BrandLogo'
import { InstagramIcon } from './InstagramIcon'

interface BookingModalProps {
  open: boolean
  onClose: () => void
  lang: Language
  initialServiceId?: string
  initialStyle?: string
}

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  onClose,
  lang,
  initialServiceId,
  initialStyle,
}) => {
  const t = COPY[lang].modal
  const [name, setName] = useState('')
  const [serviceId, setServiceId] = useState(initialServiceId || SERVICES[0].id)
  const [style, setStyle] = useState(initialStyle || '')
  const [when, setWhen] = useState('')
  const [notes, setNotes] = useState('')
  const [copiedState, setCopiedState] = useState<'idle' | 'copied' | 'opened'>('idle')

  useEffect(() => {
    if (open) {
      if (initialServiceId) setServiceId(initialServiceId)
      if (initialStyle !== undefined) setStyle(initialStyle)
      setCopiedState('idle')
    }
  }, [open, initialServiceId, initialStyle])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  const selectedServiceName = useMemo(() => {
    if (serviceId === 'gift-voucher') {
      return lang === 'en' ? 'Luxury Gift Voucher' : 'Gift Voucher de Luxo'
    }
    const found = SERVICES.find((s) => s.id === serviceId)
    return found ? found.title[lang] : SERVICES[0].title[lang]
  }, [serviceId, lang])

  const composedMessage = useMemo(() => {
    if (lang === 'pt') {
      const lines = [
        `Olá Thais! Gostaria de agendar um horário na Brazilian Nails Co. ✨`,
        name.trim() ? `• Nome: ${name.trim()}` : null,
        `• Serviço: ${selectedServiceName}`,
        style.trim() ? `• Inspiração: ${style.trim()}` : null,
        when.trim() ? `• Preferência de dia/horário: ${when.trim()}` : null,
        notes.trim() ? `• Observações: ${notes.trim()}` : null,
      ].filter(Boolean)
      return lines.join('\n')
    }

    const lines = [
      `Hi Thais! I'd love to request an appointment at Brazilian Nails Co. ✨`,
      name.trim() ? `• Name: ${name.trim()}` : null,
      `• Service: ${selectedServiceName}`,
      style.trim() ? `• Look Inspiration: ${style.trim()}` : null,
      when.trim() ? `• Preferred Day / Time: ${when.trim()}` : null,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ].filter(Boolean)
    return lines.join('\n')
  }, [lang, name, selectedServiceName, style, when, notes])

  if (!open) return null

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const handleCopyAndOpen = async () => {
    await copyMessage()
    setCopiedState('opened')
    window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer')
  }

  const handleJustCopy = async () => {
    await copyMessage()
    setCopiedState('copied')
    setTimeout(() => setCopiedState('idle'), 2600)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#17120F]/65 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <div
        className="relative w-full sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FCFBF8] border border-[#E8D9C5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top warm band */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EFE7DA] bg-[#FCFBF8]/95 backdrop-blur-md px-6 py-4">
          <BrandLogo variant="horizontal" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D9C5] bg-[#F6F1E9] text-[#3D2B1F] transition hover:bg-[#3D2B1F] hover:text-[#FCFBF8] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#B8935E]">
              {t.eyebrow}
            </p>
            <h3 className="mt-1 font-serif-editorial text-3xl sm:text-4xl font-medium text-[#2C221B]">
              {t.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B5B4E]">{t.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] mb-1.5">
                {t.nameLabel}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full rounded-xl border border-[#E8D9C5] bg-[#F6F1E9]/60 px-4 py-3 text-sm text-[#2C221B] placeholder:text-[#6B5B4E]/55 focus:border-[#C5A572] focus:bg-white focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] mb-1.5">
                {t.serviceLabel}
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full rounded-xl border border-[#E8D9C5] bg-[#F6F1E9]/60 px-4 py-3 text-sm text-[#2C221B] focus:border-[#C5A572] focus:bg-white focus:outline-none transition cursor-pointer"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.title[lang]} ({svc.duration[lang]})
                  </option>
                ))}
                <option value="gift-voucher">
                  {lang === 'en' ? 'Luxury Gift Voucher' : 'Gift Voucher de Luxo'}
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] mb-1.5">
                {t.whenLabel}
              </label>
              <input
                type="text"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                placeholder={t.whenPlaceholder}
                className="w-full rounded-xl border border-[#E8D9C5] bg-[#F6F1E9]/60 px-4 py-3 text-sm text-[#2C221B] placeholder:text-[#6B5B4E]/55 focus:border-[#C5A572] focus:bg-white focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] mb-1.5">
                {t.styleLabel}
              </label>
              <input
                type="text"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                placeholder={t.stylePlaceholder}
                className="w-full rounded-xl border border-[#E8D9C5] bg-[#F6F1E9]/60 px-4 py-3 text-sm text-[#2C221B] placeholder:text-[#6B5B4E]/55 focus:border-[#C5A572] focus:bg-white focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] mb-1.5">
              {t.notesLabel}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.notesPlaceholder}
              className="w-full rounded-xl border border-[#E8D9C5] bg-[#F6F1E9]/60 px-4 py-2.5 text-sm text-[#2C221B] placeholder:text-[#6B5B4E]/55 focus:border-[#C5A572] focus:bg-white focus:outline-none transition resize-none"
            />
          </div>

          {/* Preview Box */}
          <div className="rounded-2xl border border-[#E8D9C5] bg-[#F6F1E9] p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7342] mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              {t.previewLabel}
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#3D2B1F]">
              {composedMessage}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleCopyAndOpen}
              className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#3D2B1F] border border-[#C5A572]/60 px-6 py-3.5 text-sm font-medium text-[#FCFBF8] shadow-md transition hover:bg-[#241811] cursor-pointer"
            >
              {copiedState === 'opened' ? (
                <>
                  <Check className="h-4 w-4 text-[#DFC498]" />
                  <span>{t.copiedSuccess}</span>
                </>
              ) : (
                <>
                  <InstagramIcon className="h-4 w-4 text-[#DFC498]" />
                  <span>{t.copyAndOpen}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleJustCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A572]/70 bg-transparent px-5 py-3.5 text-sm font-medium text-[#3D2B1F] transition hover:bg-[#EFE7DA] cursor-pointer"
            >
              {copiedState === 'copied' ? (
                <>
                  <Check className="h-4 w-4 text-[#9E7342]" />
                  <span>{t.copiedOnly}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#9E7342]" />
                  <span>{t.justCopy}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
