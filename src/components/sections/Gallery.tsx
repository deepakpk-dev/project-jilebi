'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslations, useLocale } from 'next-intl'
import Image from 'next/image'
import { galleryImages } from '@/data/gallery'
import Lightbox from '@/components/ui/Lightbox'

export default function Gallery() {
  const t = useTranslations('gallery')
  const locale = useLocale()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const prevIndexRef = useRef<number | null>(null)

  // Return keyboard users to the control that opened the gallery.
  useEffect(() => {
    if (prevIndexRef.current !== null && lightboxIndex === null) {
      openerRef.current?.focus()
    }
    prevIndexRef.current = lightboxIndex
  }, [lightboxIndex])

  return (
    <section id="gallery" className="gallery-section section-padding">
      <div className="page-width">
        <div className="section-heading-row gallery-heading-row">
          <div><p className="section-eyebrow">04 / {t('label')}</p><h2 className="display-title gallery-title">{t('title')} <em>{t('title_accent')}</em></h2></div>
          <p className="body-copy">{t('intro')}</p>
        </div>

        <ul className="gallery-grid">
          {galleryImages.map((img, i) => {
            const alt = locale === 'en' ? img.alt.en : img.alt.de
            const sizes = i === 0
              ? '(min-width: 768px) 40vw, 100vw'
              : '(min-width: 900px) 24vw, 50vw'
            return (
              <li key={img.src}>
                <button
                  type="button"
                  onClick={(event) => { openerRef.current = event.currentTarget; setLightboxIndex(i) }}
                  aria-label={alt}
                  className="gallery-tile group"
                >
                  <span className="gallery-tile-image">
                    <Image
                      src={img.src}
                      alt={alt}
                      fill
                      sizes={sizes}
                      className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                      style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 group-focus-visible:bg-charcoal/15 transition-colors duration-300"
                    />
                  </span>
                  <span className="gallery-caption"><span>{alt}</span><span aria-hidden="true">↗</span></span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="gallery-action"><button type="button" className="btn-outline" onClick={(event) => { openerRef.current = event.currentTarget; setLightboxIndex(0) }}>{t('view_all')}<span aria-hidden="true">→</span></button></div>
      </div>

      {lightboxIndex !== null && createPortal(
        <Lightbox
          src={galleryImages[lightboxIndex].src}
          alt={locale === 'en' ? galleryImages[lightboxIndex].alt.en : galleryImages[lightboxIndex].alt.de}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex(
              (lightboxIndex - 1 + galleryImages.length) % galleryImages.length,
            )
          }
          onNext={() =>
            setLightboxIndex((lightboxIndex + 1) % galleryImages.length)
          }
          prevLabel={t('prev')}
          nextLabel={t('next')}
          closeLabel={t('close')}
        />,
        document.body,
      )}
    </section>
  )
}
