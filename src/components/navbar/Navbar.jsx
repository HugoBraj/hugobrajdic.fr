import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import LanguageSwitcher from '../language-switcher/LanguageSwitcher'
import ThemeSwitcher from '../theme-switcher/ThemeSwitcher'
import './navbar.css'

// `minimal` : seulement le logo, la langue et le thème (mode « site en travaux »)
const Navbar = ({ minimal = false }) => {
  const { t } = useTranslation()

  return (
    <header className="navbar">
      <div className="navbar__container wrap">
        {/* Logo signature */}
        <Link to="/" className="navbar__logo" aria-label={t('nav_home')}>
          <svg viewBox="0 0 94 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path className="navbar__signature" d="M23.3405 6.40903C23.3405 6.40903 38.8246 46 42 70C43.0881 78.2244 33 77 31.5 65C30.111 53.8877 33.1426 50.9724 39.6754 39.4374C46.8161 26.8288 47.1665 6.40903 47.0104 3.09064C46.8544 -0.227752 55.2819 88.7984 53.7213 68.9399C52.1606 49.0815 51.9005 25.2824 51.9005 18.8011C51.9005 12.3199 62.4341 7.76327 71.2526 12.3199C78.0221 15.8178 81.839 21.6774 80.9286 29.2229C79.5731 40.4584 53.7213 39.4374 53.7213 39.4374C53.7213 39.4374 74.9378 33.9125 83.4777 41.8225C88.1634 46.1625 91.3521 49.9764 90.9688 56.3404C90.6251 62.0496 87.4696 68.1495 83.4777 72.2583C59.5997 96.8351 5.96524 80.9172 3 65.7771" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </Link>

        <nav className="navbar__menu" aria-label={t('nav_label')}>
          {!minimal && (
            <>
              <Link to="/works" className="navbar__link">{t('nav_works')}</Link>
              <Link to="/creations" className="navbar__link">{t('nav_creations')}</Link>
              <Link to="/contact" className="navbar__link">{t('nav_contact')}</Link>
            </>
          )}
          <span className="navbar__prefs">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </span>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
