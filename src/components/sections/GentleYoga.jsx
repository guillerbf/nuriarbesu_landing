import { useTranslation } from 'react-i18next'
import Button from '../ui/Button'
import RichText from '../ui/RichText'
import contentData from '../../data/content.json'

function GentleYoga() {
  const { t } = useTranslation()

  return (
    <section id="gentle-yoga" className="section-container bg-white py-80">
      <div className="content-wrapper">
        <h2 className="text-lato-bold text-[32px] mb-32">
          {t('pages.home.sections.gentleYoga.heading')}
        </h2>

        <RichText
          text={t('pages.home.sections.gentleYoga.intro')}
          className="text-lato-regular mb-20"
        />

        <RichText
          text={t('pages.home.sections.gentleYoga.format')}
          className="text-lato-regular mb-20"
        />

        <RichText
          text={t('pages.home.sections.gentleYoga.schedule')}
          className="text-lato-regular mb-20"
        />

        <RichText
          text={t('pages.home.sections.gentleYoga.benefits')}
          className="text-lato-regular mb-20"
        />

        <Button
          href={contentData.contactForm.url}
          openInNewTab={contentData.contactForm.openInNewTab}
          className="max-w-[220px]"
        >
          {t('pages.home.sections.gentleYoga.ctaButton.text')}
        </Button>
      </div>
    </section>
  )
}

export default GentleYoga
