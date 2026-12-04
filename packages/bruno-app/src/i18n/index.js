import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEn from './translation/en.json';
import translationZhCN from './translation/zh-CN.json';

const resources = {
  'en': {
    translation: translationEn
  },
  'zh-CN': {
    translation: translationZhCN
  }
};

const defaultLanguage = typeof __BRUNO_ZH_CN__ !== 'undefined' && __BRUNO_ZH_CN__ ? 'zh-CN' : 'en';

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: defaultLanguage,
    fallbackLng: 'en',
    supportedLngs: ['zh-CN', 'en'],

    ns: 'translation', // Use translation as the default Namespace that will be loaded by default

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
