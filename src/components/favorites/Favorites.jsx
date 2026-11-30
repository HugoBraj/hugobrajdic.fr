import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './favorites.css'

/**
 * Texte découpé en lettres pour qu'il s'écrive au fur et à mesure.
 * Les mots restent insécables ; le texte complet est lu tel quel par les lecteurs d'écran.
 */
const HandwrittenText = ({ text, className = '' }) => {
  let index = 0
  return (
    <span className={`handwritten ${className}`}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <React.Fragment key={w}>
            {w > 0 && ' '}
            <span className="handwritten__word">
              {[...word].map((char) => {
                const i = index++
                return (
                  <span key={i} className="handwritten__char" style={{ '--i': i }}>
                    {char}
                  </span>
                )
              })}
            </span>
          </React.Fragment>
        ))}
      </span>
    </span>
  )
}

// Coups de cœur du moment. `image` (dans public/favorites/) remplace l'affiche typographique.
// Un commentaire vide dans les traductions masque simplement la bulle au survol.
const FAVORITES = [
  { id: 'arcane', title: 'Arcane', kindKey: 'fav_kind_series', by: 'Fortiche', bg: '#3b2346', fg: '#f2c6e9', image: '/favorites/arcane.webp' },
  { id: 'dark', title: 'Dark', kindKey: 'fav_kind_series', bg: '#1d2b24', fg: '#cfe0d4', image: '/favorites/dark.webp' },
  { id: 'bg3', title: 'Baldur’s Gate 3', kindKey: 'fav_kind_game', bg: '#3a2413', fg: '#f0d3a6', image: '/favorites/baldurs-gate-3.webp' },
  { id: 'overcooked', title: 'Overcooked', kindKey: 'fav_kind_coop', bg: '#123247', fg: '#d6ecf7', image: '/favorites/overcooked.webp' },
  { id: 'capes', title: 'De cape et de crocs', kindKey: 'fav_kind_comic', bg: '#40301a', fg: '#f3e1bd', image: '/favorites/de-cape-et-de-crocs.webp' },
  { id: 'fairytale', titleKey: 'fav_fairytale_title', kindKey: 'fav_kind_novel', by: 'S. King', bg: '#22233a', fg: '#d9d6f2', image: '/favorites/conte-de-fees.webp' }
]

const Favorites = () => {
  const { t } = useTranslation()
  const [openId, setOpenId] = useState(null)

  return (
    <section className="favorites section" id="favorites">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">{t('fav_title')}</h2>
          <span className="hand favorites__hint favorites__hint--hover">{t('fav_hint')}</span>
          <span className="hand favorites__hint favorites__hint--touch">{t('fav_hint_touch')}</span>
        </div>

        <ul className="favorites__list">
          {FAVORITES.map((fav) => {
            const title = fav.titleKey ? t(fav.titleKey) : fav.title
            const comment = t(`fav_${fav.id}_comment`)
            const isOpen = openId === fav.id

            return (
              <li key={fav.id}>
                <figure
                  className={`fav ${isOpen ? 'is-open' : ''}`}
                  tabIndex={0}
                  onClick={() => setOpenId(isOpen ? null : fav.id)}
                  style={{ '--bg': fav.bg, '--fg': fav.fg }}
                >
                  <div className="fav__poster">
                    {fav.image ? (
                      <img src={fav.image} alt={title} loading="lazy" />
                    ) : (
                      <span className="fav__title">{title}</span>
                    )}
                    {comment && (
                      <span className="fav__comment">
                        <HandwrittenText text={comment} className="fav__comment-text" />
                      </span>
                    )}
                  </div>
                  <figcaption>
                    {t(fav.kindKey)}{fav.by ? ` · ${fav.by}` : ''}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Favorites
