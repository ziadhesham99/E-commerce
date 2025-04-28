import useGlobalLanguage from './useGlobalLanguage';
import { useLanguageStore } from '../store.tsx';
import Flag from 'react-world-flags';
import { useState } from 'react';
import { t } from 'i18next';
// import { FaLanguage } from 'react-icons/fa'; // Arabic Icon (Example)

const LanguageSwitcher = () => {
  const { setLanguage } = useGlobalLanguage();
  const language = useLanguageStore(state => state.language);
  const [isActive, setIsActive] = useState(false);
  const [selected, setSelected] = useState(language);
  return (
    <div
      className={` grid items-center w-full p-1.5`}
      onClick={() => setIsActive(!isActive)}
    >
      <div className={`text-xl cursor-pointer `}>
        {t('Language')}
        {'   '}
        <span
          className={`text-xs transition-transform duration-500 ${
            isActive ? 'rotate-180' : 'rotate-0'
          } transform inline-block`}
        >
          ▼
        </span>
      </div>
      <div
        className={`transition-all duration-300 overflow-hidden max-h-0   ${
          isActive ? 'max-h-40 my-1.5' : ''
        }`}
      >
        <div
          onClick={() => {
            setLanguage('en');
            setSelected('en');
          }}
          className={`w-full flex pl-1 pr-3 py-1 text-xl rounded cursor-pointer hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none active:bg-blue-500 ${selected == 'en' ? 'bg-l-btnHover dark:bg-d-btnHover' : ''}`}
        >
          <Flag
            code="GB"
            className="w-6 h-4 my-1 mr-2 select-none"
            alt="UK Flag"
          />
          English
        </div>
        <div
          onClick={() => {
            setLanguage('ar');
            setSelected('ar');
          }}
          className={`w-full mt-1 flex pl-1 pr-3 py-1 text-xl rounded cursor-pointer hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none active:bg-blue-500 ${selected == 'ar' ? 'bg-l-btnHover dark:bg-d-btnHover' : ''}`}
        >
          <Flag
            code="EG"
            className="w-6 h-4 my-1 mr-2 select-none"
            alt="Egypt Flag"
          />
          العربية
        </div>
      </div>
    </div>
  );
};
export default LanguageSwitcher;
