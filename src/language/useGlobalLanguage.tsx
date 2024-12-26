import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '../store';

const useGlobalLanguage = () => {
  const { i18n } = useTranslation();
  const { language, setLanguage } = useLanguageStore();

  useEffect(() => {
    i18n.changeLanguage(language).then(() =>{} );
  }, [language, i18n]);

  return { language, setLanguage };
};

export default useGlobalLanguage;
