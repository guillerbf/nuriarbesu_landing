import { useTranslation } from 'react-i18next'

function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en'
    i18n.changeLanguage(newLang)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="px-10 py-10 rounded-sm text-black hover:bg-beige transition-colors"
      aria-label="Switch language"
    >
      {i18n.language === 'en' ? 'ES' : 'EN'}
    </button>
  )
}

export default LanguageSwitcher
