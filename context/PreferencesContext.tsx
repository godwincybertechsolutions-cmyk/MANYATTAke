import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import i18n from '../i18n';

export type Currency = 'KES' | 'USD' | 'EUR' | 'GBP';
export type Language = 'en' | 'sw' | 'es' | 'fr' | 'it' | 'de' | 'pl';

export const SUPPORTED_LANGUAGES: Array<{ label: string; code: Language }> = [
  { label: 'English', code: 'en' },
  { label: 'Kiswahili', code: 'sw' },
  { label: 'Español', code: 'es' },
  { label: 'Français', code: 'fr' },
  { label: 'Italiano', code: 'it' },
  { label: 'Deutsch', code: 'de' },
  { label: 'Polski', code: 'pl' },
];

const currencyRates: Record<Currency, number> = {
  KES: 1,
  USD: 1 / 129,
  EUR: 1 / 140,
  GBP: 1 / 164,
};

const currencyLocales: Record<Currency, string> = {
  KES: 'en-KE',
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
};

interface PreferencesContextValue {
  currency: Currency;
  language: Language;
  setCurrency: (currency: Currency) => void;
  setLanguage: (language: Language) => void;
  formatPrice: (amount: number | string, sourceCurrency?: string) => string;
}

const PreferencesContext = createContext<PreferencesContextValue | undefined>(undefined);

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<Currency>('KES');
  const [language, setLanguageState] = useState<Language>((i18n.resolvedLanguage ?? i18n.language) as Language);

  useEffect(() => {
    const storedCurrency = window.sessionStorage.getItem('manyatta-currency') as Currency | null;
    if (storedCurrency && storedCurrency in currencyRates) setCurrency(storedCurrency);

    const syncLanguage = (nextLanguage: string) => {
      const languageCode = nextLanguage.split('-')[0] as Language;
      const supportedLanguage = SUPPORTED_LANGUAGES.some(({ code }) => code === languageCode) ? languageCode : 'en';
      setLanguageState(supportedLanguage);
      document.documentElement.lang = supportedLanguage;
    };
    i18n.on('languageChanged', syncLanguage);
    syncLanguage(i18n.resolvedLanguage ?? i18n.language);
    return () => i18n.off('languageChanged', syncLanguage);
  }, []);

  const value = useMemo(() => ({
    currency,
    language,
    setCurrency: (next: Currency) => {
      setCurrency(next);
      window.sessionStorage.setItem('manyatta-currency', next);
    },
    setLanguage: (next: Language) => {
      void i18n.changeLanguage(next);
    },
    formatPrice: (amount: number | string, sourceCurrency = 'KES') => {
      if (!amount) return '';
      const strAmount = String(amount);
      const matches = strAmount.match(/[\d.,]+/);
      
      if (!matches) {
        return strAmount; // Return as is (e.g. "Price on request")
      }
      
      const numericAmount = Number(matches[0].replace(/,/g, '')) || 0;
      const source = sourceCurrency.toUpperCase() as Currency;
      const inKes = source === 'KES' ? numericAmount : numericAmount / currencyRates[source] || numericAmount;
      
      const formatted = new Intl.NumberFormat(currencyLocales[currency], {
        style: 'currency',
        currency,
        maximumFractionDigits: currency === 'KES' ? 0 : 2,
      }).format(inKes * currencyRates[currency]);
      
      // If the original string had text around the number, we might want to keep it, but for now just returning formatted is fine
      return formatted;
    },
  }), [currency, language]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
};

export const usePreferences = () => {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider');
  return context;
};
