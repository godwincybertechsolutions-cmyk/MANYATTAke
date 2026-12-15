import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      navigation: {
        main: 'Main navigation',
        home: 'Home',
        mountainVillas: 'Mountain Villas',
        urbanApartments: 'Urban Apartments',
        safaris: 'Safaris',
        others: 'Experiences',
        book: 'Book',
        bookNow: 'Book Now',
        now: 'Now',
        bookYourStay: 'Book your stay',
        currency: 'Currency',
        language: 'Language',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        skipToContent: 'Skip to main content',
        homeLabel: '{{name}} — Home',
      },
      languages: {
        en: 'English',
        sw: 'Kiswahili',
      },
    },
  },
  sw: {
    translation: {
      navigation: {
        main: 'Urambazaji mkuu',
        home: 'Nyumbani',
        mountainVillas: 'Vila za Milimani',
        urbanApartments: 'Fleti za Mjini',
        safaris: 'Safari',
        others: 'Matukio',
        book: 'Weka nafasi',
        bookNow: 'Weka Nafasi Sasa',
        now: 'Sasa',
        bookYourStay: 'Weka nafasi ya makazi',
        currency: 'Sarafu',
        language: 'Lugha',
        openMenu: 'Fungua menyu',
        closeMenu: 'Funga menyu',
        skipToContent: 'Ruka hadi maudhui makuu',
        homeLabel: '{{name}} — Nyumbani',
      },
      languages: {
        en: 'English',
        sw: 'Kiswahili',
      },
    },
  },
} as const;

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'sw'],
    load: 'languageOnly',
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'i18nextLng',
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  });

export default i18n;
