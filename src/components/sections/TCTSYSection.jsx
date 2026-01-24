import { useTranslation } from 'react-i18next'
import Button from '../ui/Button'
import RichText from '../ui/RichText'
import contentData from '../../data/content.json'

function TCTSYSection() {
  const { t } = useTranslation()

  const benefitsItems = t('pages.home.sections.tctsySection.benefits.items', { returnObjects: true })
  const targetItems = t('pages.home.sections.tctsySection.target.items', { returnObjects: true })

  return (
    <section id="tctsy" className="section-container bg-white py-80">
      <div className="content-wrapper">
        <h2 className="text-lato-bold text-[32px] mb-32">
          {t('pages.home.sections.tctsySection.heading')}
        </h2>

        <div className="flex flex-col gap-20">
          <RichText
            text={t('pages.home.sections.tctsySection.description')}
            className="text-lato-regular"
          />

          {/* Benefits */}
          <div>
            <h3 className="text-lato-bold text-xl mb-12">
              {t('pages.home.sections.tctsySection.benefits.heading')}
            </h3>
            <RichText
              text={t('pages.home.sections.tctsySection.benefits.intro')}
              className="text-lato-regular mb-4"
            />
            <ul className="list-disc pl-24 mb-8 space-y-8">
              {benefitsItems.map((item, index) => (
                <li key={index} className="text-lato-regular">{item}</li>
              ))}
            </ul>
            <RichText
              text={t('pages.home.sections.tctsySection.benefits.outro')}
              className="text-lato-regular"
            />
          </div>

          {/* Target audience */}
          <div>
            <h3 className="text-lato-bold text-xl mb-12">
              {t('pages.home.sections.tctsySection.target.heading')}
            </h3>
            <ul className="list-disc pl-24 space-y-8">
              {targetItems.map((item, index) => (
                <li key={index} className="text-lato-regular">{item}</li>
              ))}
            </ul>
          </div>

          <RichText
            text={t('pages.home.sections.tctsySection.ending')}
            className="text-lato-regular"
          />
        </div>

        <Button
          href={contentData.contactForm.url}
          openInNewTab={contentData.contactForm.openInNewTab}
          className="max-w-[220px] mt-32"
        >
          {t('pages.home.sections.tctsySection.ctaButton.text')}
        </Button>
      </div>
    </section>
  )
}

export default TCTSYSection
