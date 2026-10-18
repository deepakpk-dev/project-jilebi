import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function Footer() {
  const t = useTranslations('footer')

  return (
    <footer id="contact" className="site-footer section-padding">
      <div className="page-width">
        <div className="footer-grid">
          <div>
            <a href="#main" className="footer-brand" aria-label={t('back_top')}>Jilebi<span aria-hidden="true">.</span></a>
            <p className="footer-subtitle">{t('subtitle')}</p>
          </div>
          <div>
            <h3>{t('hours_title')}</h3>
            <dl>
              <div><dt>{t('lunch')}</dt><dd>{t('lunch_hours')}</dd></div>
              <div><dt>{t('dinner')}</dt><dd>{t('dinner_hours')}</dd></div>
            </dl>
            <p className="footer-closed">{t('closed_note')}</p>
          </div>
          <div>
            <h3>{t('address_title')}</h3>
            <address>Marktstraße 8<br />72622 Nürtingen</address>
            <a className="footer-directions" href="https://www.google.com/maps/search/?api=1&query=Marktstra%C3%9Fe+8+72622+N%C3%BCrtingen" target="_blank" rel="noreferrer">
              {t('directions')} ↗
            </a>
          </div>
          <div>
            <h3>{t('contact_title')}</h3>
            <a href="mailto:info@jilebi.de">info@jilebi.de</a>
            <a href="tel:+497022904030">+49 7022 904 030</a>
          </div>
          <div className="footer-illustration" aria-hidden="true" />
        </div>
        <div className="footer-bottom">
          <p>{t('copyright')}</p>
          <a href="https://builtbydeepak.com/" target="_blank" rel="noreferrer" className="footer-credit">{t('credit')}</a>
          <div>
            <Link href="/impressum">{t('impressum')}</Link>
            <Link href="/datenschutz">{t('datenschutz')}</Link>
          </div>
        </div>
        <p className="footer-demo">{t('demo_notice')}</p>
      </div>
    </footer>
  )
}
