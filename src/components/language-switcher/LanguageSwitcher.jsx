import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './language-switcher.css';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const isFr = i18n.language === 'fr';

  // garde l'attribut lang de la page en phase avec la langue affichée
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const toggleLang = () => {
    const newLang = isFr ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
    try {
      localStorage.setItem('lang', newLang);
    } catch (e) {
      // stockage indisponible : la langue ne sera simplement pas mémorisée
    }
  };

  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={toggleLang}
      aria-label={isFr ? 'Switch to English' : 'Passer en français'}
    >
      <span className={isFr ? 'is-active' : ''}>FR</span>
      <span className="lang-toggle__sep" aria-hidden="true"> / </span>
      <span className={!isFr ? 'is-active' : ''}>EN</span>
    </button>
  );
};

export default LanguageSwitcher;
