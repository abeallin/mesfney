import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../messages/en.json';
import ti from '../messages/ti.json';

i18n
  .use(initReactI18next)
  .init({
    debug: false,
    // Start in English until Providers switches to the page's language.
    lng: 'en',
    fallbackLng: 'en',
    // i18next 27 treats '' as missing and would show the key; keep empty phrases empty.
    returnEmptyString: true,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: { translation: en },
      ti: { translation: ti },
    },
  });

export default i18n;
