import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './theme-switcher.css'

const STORAGE_KEY = 'theme'
const THEME_COLORS = { dark: '#10151b', light: '#f3efe7' }

const readStored = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch (e) {
    return null
  }
}

// Thème du navigateur ; sombre s'il n'en annonce aucun
const systemTheme = () =>
  window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

const ThemeSwitcher = () => {
  const { t } = useTranslation()
  const [stored, setStored] = useState(readStored)
  const [system, setSystem] = useState(systemTheme)
  const theme = stored || system

  // Suit les changements du thème du navigateur tant qu'aucun choix n'est enregistré
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const query = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => setSystem(query.matches ? 'light' : 'dark')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  // Barre du navigateur mobile accordée au thème affiché
  useEffect(() => {
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', THEME_COLORS[theme])
    })
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.setAttribute('data-theme', next)
    window.setTimeout(() => root.classList.remove('theme-switching'), 400)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch (e) {
      // stockage indisponible : le choix vaut pour cette visite seulement
    }
    setStored(next)
  }

  const label = theme === 'dark' ? t('theme_to_light') : t('theme_to_dark')

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {theme === 'dark' ? (
        // soleil dessiné : on passe au jour
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 7.6C14.5 7.5 16.5 9.4 16.4 12C16.3 14.5 14.4 16.4 12 16.4C9.5 16.5 7.6 14.5 7.7 12C7.7 9.6 9.6 7.7 12 7.6Z" />
          <path d="M12 2.6V4.9M12 19.2V21.4M2.6 12.1H4.8M19.3 11.9H21.4M5.3 5.4L6.9 7M17.1 17.1L18.7 18.6M5.4 18.7L7 17.1M17 7L18.6 5.3" />
        </svg>
      ) : (
        // croissant de lune dessiné : on passe à la nuit
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M15.8 3.4C11.4 3.9 8.4 7.6 8.6 12.1C8.8 16.4 12.3 19.7 16.6 19.9C14.9 21 12.9 21.5 10.8 21.3C5.9 20.8 2.4 16.5 2.9 11.6C3.4 6.9 7.5 3.4 12.2 3.1C13.5 3 14.7 3.1 15.8 3.4Z" />
          <path d="M19.2 6.2L19.4 8.6M18.1 7.5L20.6 7.3" />
        </svg>
      )}
    </button>
  )
}

export default ThemeSwitcher
