import useGlobalLanguage from './useGlobalLanguage';
import { useLanguageStore } from '../store.tsx';
import Flag from 'react-world-flags';
// import { FaLanguage } from 'react-icons/fa'; // Arabic Icon (Example)

const LanguageSwitcher = () => {
  const { setLanguage } = useGlobalLanguage();
  const language = useLanguageStore(state => state.language);

  return (
    <div className="flex items-center w-full">
      {language == 'ar' ? (
        <div
          onClick={() => setLanguage('en')}
          className="w-full flex pl-1 pr-3 py-1 text-xl  hover:bg-blue-600 active:bg-blue-700  rounded focus:outline-none"
        >
          <Flag code="GB" className="w-7 h-5 my-1 mr-2" alt="UK Flag" /> English
        </div>
      ) : (
        <div
          onClick={() => setLanguage('ar')}
          className="w-full flex pl-1 pr-3 py-1 text-xl rounded  hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none active:bg-blue-500"
        >
          <Flag code="EG" className="w-7 h-5 my-1 mr-2" alt="Egypt Flag" />
          العربية
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
