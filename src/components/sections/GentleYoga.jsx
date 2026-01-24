import { useTranslation } from 'react-i18next'
import Button from '../ui/Button'
import RichText from '../ui/RichText'
import contentData from '../../data/content.json'

function GentleYoga() {
  const { t } = useTranslation()

  const formatItems = t('pages.home.sections.gentleYoga.format.items', { returnObjects: true })
  const scheduleItems = t('pages.home.sections.gentleYoga.schedule.items', { returnObjects: true })
  const benefitsItems = t('pages.home.sections.gentleYoga.benefits.items', { returnObjects: true })

  return (
    <section id="gentle-yoga" className="section-container bg-white py-80">
      <div className="content-wrapper">
        <h2 className="text-lato-bold text-[32px] mb-32">
          {t('pages.home.sections.gentleYoga.heading')}
        </h2>

        <RichText
          text={t('pages.home.sections.gentleYoga.intro')}
          className="text-lato-regular mb-24"
        />

        {/* Format */}
        <div className="mb-24">
          <RichText
            text={t('pages.home.sections.gentleYoga.format.text')}
            className="text-lato-regular mb-4"
          />
          <ul className="list-disc pl-24 space-y-8">
            {formatItems.map((item, index) => (
              <li key={index} className="text-lato-regular">{item}</li>
            ))}
          </ul>
        </div>

        {/* Schedule */}
        <div className="mb-24">
          <h3 className="text-lato-bold text-lg mb-12">
            {t('pages.home.sections.gentleYoga.schedule.heading')}
          </h3>
          <ul className="list-disc pl-24 space-y-8">
            {scheduleItems.map((item, index) => (
              <li key={index} className="text-lato-regular">{item}</li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div className="mb-24">
          <h3 className="text-lato-bold text-lg mb-12">
            {t('pages.home.sections.gentleYoga.benefits.heading')}
          </h3>
          <ul className="list-disc pl-24 space-y-8">
            {benefitsItems.map((item, index) => (
              <li key={index} className="text-lato-regular">{item}</li>
            ))}
          </ul>
        </div>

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
