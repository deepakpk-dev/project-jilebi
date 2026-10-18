import Image from 'next/image'
import { useTranslations } from 'next-intl'
import BrandIcon from '@/components/ui/BrandIcon'

export default function Hero() {
  const t = useTranslations('hero')
  return (
    <section className="hero-section">
      <div className="hero-composition">
        <div className="hero-copy">
          <p className="hero-topline"><span>{t('eyebrow')}</span></p>
          <h1 className="hero-wordmark">Jilebi<span aria-hidden="true">.</span></h1>
          <p className="hero-headline">{t('headline')}<br /><em>{t('headline_accent')}</em></p>
          <p className="hero-description">{t('tagline')}</p>
          <div className="hero-actions">
            <a href="#reservation" className="btn-primary">{t('cta_reserve')}<span aria-hidden="true">↗</span></a>
            <a href="#menu" className="btn-outline">{t('cta_menu')}<span aria-hidden="true">↗</span></a>
          </div>
          <ul className="hero-values">
            <li><BrandIcon name="leaf" />{t('fresh')}</li>
            <li><BrandIcon name="heart" />{t('shared')}</li>
            <li><BrandIcon name="guests" />{t('warm_welcome')}</li>
          </ul>
        </div>
        <figure className="hero-visual">
          <div className="hero-photo-frame">
            <div className="hero-dish"><Image src="/reference/hero-dish-clean.webp" alt={t('image_alt')} fill sizes="(min-width: 900px) 48vw, 90vw" className="object-cover" priority loading="eager" /></div>
          </div>
          <figcaption className="hero-photo-caption">{t('image_caption')}</figcaption>
        </figure>
      </div>
    </section>
  )
}
