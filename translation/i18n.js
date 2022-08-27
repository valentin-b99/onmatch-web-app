import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import LanguageDetector from 'i18next-browser-languagedetector';

import fr from './components/fr';

const resources = {
  fr,
};
const fallbackLng = 'fr';
const ns = [
  'common',
  'subscription',
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',

    fallbackLng,
    resources,

    ns,
    defaultNS: 'common',

    debug: true,

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;