import { useTranslation } from 'react-i18next'
import Button from '../ui/Button'
import RichText from '../ui/RichText'
import contentData from '../../data/content.json'

function TCTSYSection() {
  const { t } = useTranslation()

  return (
    <section id="tctsy" className="section-container bg-white py-80">
      <div className="content-wrapper">
        <h2 className="text-lato-bold text-[32px] mb-32">
          {t('pages.home.sections.tctsySection.heading')}
        </h2>

        <div className="flex flex-col gap-10 py-8">
          <RichText
            text={t('pages.home.sections.tctsySection.description')}
            className="text-lato-regular"
          />

          <div className="mt-20">
            <text className="text-lato-bold mb-10">
              {t('pages.home.sections.tctsySection.benefits.heading')}
            </text>
            <RichText
              text={t('pages.home.sections.tctsySection.benefits.text')}
              className="text-lato-regular"
            />
          </div>

          <div className="mt-20">
            <text className="text-lato-bold mb-10">
              {t('pages.home.sections.tctsySection.target.heading')}
            </text>
            <RichText
              text={t('pages.home.sections.tctsySection.target.text')}
              className="text-lato-regular"
            />
          </div>
          <RichText
            text={t('pages.home.sections.tctsySection.ending')}
            className="text-lato-regular"
          />
        </div>

        <Button
          href={contentData.contactForm.url}
          openInNewTab={contentData.contactForm.openInNewTab}
          className="max-w-[220px] mt-20"
        >
          {t('pages.home.sections.tctsySection.ctaButton.text')}
        </Button>
      </div>
    </section>
  )
}

export default TCTSYSection
