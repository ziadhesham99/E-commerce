import React from 'react';
import  useGlobalLanguage  from './useGlobalLanguage';

const LanguageSwitcher = () => {
  const { setLanguage } = useGlobalLanguage();

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => setLanguage('en')}
        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('ar')}
        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
      >
        AR
      </button>
    </div>
  );
};

export default LanguageSwitcher;
