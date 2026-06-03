import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { lang } = useLanguage()

  const currentYear = new Date().getFullYear()

  const footerText = () => {
    if (lang === 'ru') return `© ${currentYear} Айдай Джолчубекова. Все права защищены.`
    if (lang === 'kg') return `© ${currentYear} Айдай Джолчубекова. Бардык укуктар сакталган.`
    return `© ${currentYear} Aida Djolchubeko. All rights reserved.`
  }

  return (
    <footer className="
      bg-[#061224]
      text-[#B3CFE5]
      py-8
    ">
      <div className="
        max-w-7xl
        mx-auto
        px-6
        text-center
      ">
        {footerText()}
      </div>
    </footer>
  )
}