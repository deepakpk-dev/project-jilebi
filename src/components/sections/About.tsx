import Image from 'next/image'
import { useTranslations } from 'next-intl'

export default function About() {
  const t = useTranslations('about')
  return (
    <section id="about" className="story-section section-padding">
      <div className="story-layout page-width">
        <div className="story-image">
          <Image src="/images/jilebi/story-room.webp" alt={t('image_alt')} fill sizes="(min-width: 900px) 51vw, 90vw" className="object-cover" />
          <span className="photo-caption">{t('caption')}</span>
        </div>
        <div className="story-copy">
          <p className="section-eyebrow">01 / {t('label')}</p>
          <h2 className="display-title story-title">{t('title')}<br />{t('title_accent')}</h2>
          <p className="story-intro">{t('intro')}</p>
          <p className="body-copy">{t('body')}</p>
          <a href="#menu" className="text-link">{t('cta')}<span aria-hidden="true">↗</span></a>
          <div className="story-signature"><span aria-hidden="true">“</span><p>{t('signature')}</p></div>
        </div>
      </div>
    </section>
  )
}
