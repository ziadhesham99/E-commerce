import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

// Initialize i18next with necessary configurations
i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
detection:{
      order:["cookie","htmlTag"],
  caches: ["cookie"],
},
backend:{
      loadPath:"src/language/{{lng}}/translation.json"
}
  }).then(() =>{});

 export default i18n;
