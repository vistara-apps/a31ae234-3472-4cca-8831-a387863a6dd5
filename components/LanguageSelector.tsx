'use client';

import { Globe, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { LANGUAGES } from '@/lib/constants';

interface LanguageSelectorProps {
  variant?: 'default';
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
}

export function LanguageSelector({ 
  variant = 'default', 
  selectedLanguage, 
  onLanguageChange 
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedLang = LANGUAGES.find(lang => lang.code === selectedLanguage) || LANGUAGES[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-card p-3 rounded-lg hover:bg-opacity-20 transition-all duration-200 flex items-center space-x-2 min-w-[120px]"
      >
        <Globe className="w-4 h-4" />
        <span className="text-sm">{selectedLang.name}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full glass-card rounded-lg overflow-hidden z-10">
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              onClick={() => {
                onLanguageChange(language.code);
                setIsOpen(false);
              }}
              className={`w-full p-3 text-left hover:bg-white hover:bg-opacity-10 transition-all duration-200 ${
                selectedLanguage === language.code ? 'bg-purple-500 bg-opacity-20' : ''
              }`}
            >
              <span className="text-sm">{language.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
