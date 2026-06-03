import { createContext, useContext, useState } from 'react'

import ru from '../locales/ru'
import en from '../locales/en'
import kg from '../locales/kg'

const LanguageContext = createContext()

const translations = {
  ru,
  en,
  kg
}

export function LanguageProvider({ children }) {
  const savedLang = localStorage.getItem('lang') || 'ru'

  const [lang, setLangState] = useState(savedLang)

  const setLang = (newLang) => {
    setLangState(newLang)
    localStorage.setItem('lang', newLang)
  }

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: translations[lang]
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () =>
  useContext(LanguageContext)