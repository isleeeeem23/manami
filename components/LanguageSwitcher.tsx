
import React from 'react';
import { useLocalization } from '../context/LocalizationContext';
import type { Language } from '../types';

const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useLocalization();

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'EN' },
    { code: 'fr', name: 'FR' },
    { code: 'ar', name: 'AR' },
  ];

  return (
    <div className="flex items-center bg-base-100 rounded-full p-1 border border-gray-600">
      {languages.map((language) => (
        <button
          key={language.code}
          onClick={() => setLang(language.code)}
          className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-200 ${
            lang === language.code
              ? 'bg-primary text-white'
              : 'text-gray-400 hover:bg-gray-700'
          }`}
        >
          {language.name}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
