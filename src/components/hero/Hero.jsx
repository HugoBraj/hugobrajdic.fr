import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SketchBox from '../sketch/SketchBox'
import "./hero.css"

// Petites étoiles dessinées autour de « mondes » (position, taille, délai, forme)
const STARS = [
  { x: '-18px', y: '-14px', size: 22, delay: '0s', shape: 'sparkle' },
  { x: 'calc(100% - 4px)', y: '-14px', size: 17, delay: '0.08s', shape: 'sparkle' },
  { x: 'calc(100% + 12px)', y: '30%', size: 12, delay: '0.16s', shape: 'cross' },
  { x: '40%', y: '-24px', size: 8, delay: '0.22s', shape: 'dot' }
]

const STAR_PATHS = {
  // étoile à quatre branches, tracée d'un seul geste, un peu asymétrique
  sparkle: 'M12 2.5C12.4 8.2 15.4 11.4 21.5 12C15.6 12.7 12.5 15.6 12 21.5C11.4 15.7 8.5 12.6 2.5 12.1C8.4 11.5 11.5 8.4 12 2.5Z',
  cross: 'M12 4L12.3 20M4.2 12.4L19.8 11.8',
  dot: 'M12 8.5C14.1 8.4 15.6 10 15.5 12C15.4 14 13.9 15.5 12 15.5C10 15.6 8.4 14 8.5 12C8.6 10 10 8.6 12 8.5Z'
}

/**
 * En-tête du site. Avec `wip`, version « site en travaux » : pas de boutons,
 * juste une note manuscrite qui annonce la refonte.
 */
const Hero = ({ wip = false }) => {
  const { t } = useTranslation()

  return (
    <section className="hero" id="hero">
      <div className="hero__container wrap">
        <h1 className="hero__name">Hugo Brajdic</h1>

        <p className="hero__thesis">
          {t('hero_thesis_before')}
          <span className="hero__word">
            {t('hero_thesis_word')}
            <svg className="hero__underline" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 8 C 20 3, 45 10, 62 6 S 90 3, 98 7" />
            </svg>
            {STARS.map((star, i) => (
              <svg
                key={i}
                className={`hero__star hero__star--${star.shape}`}
                viewBox="0 0 24 24"
                width={star.size}
                height={star.size}
                style={{ left: star.x, top: star.y, '--d': star.delay }}
                aria-hidden="true"
              >
                <path d={STAR_PATHS[star.shape]} pathLength="1" />
              </svg>
            ))}
          </span>
          {t('hero_thesis_after')}
        </p>

        {wip ? (
          <div className="hero__foot">
            <p className="hero__avail hero__wip hand">
              <svg viewBox="0 0 34 24" aria-hidden="true">
                <path d="M2 4 C 10 18, 20 20, 31 14 M24 10 L31 14 L26 20" />
              </svg>
              {t('hero_wip')}
            </p>
          </div>
        ) : (
        <div className="hero__foot">
          <Link to="/works" className="btn btn--fill">
            {t('hero_cta_works')}
            <SketchBox fill />
          </Link>
          <a href="/Hugo_Brajdic_CV.pdf" className="btn btn--quiet" target="_blank" rel="noreferrer">
            {t('hero_cta_cv')}
            <SketchBox />
          </a>
          <p className="hero__avail hand">
            <svg viewBox="0 0 34 24" aria-hidden="true">
              <path d="M2 4 C 10 18, 20 20, 31 14 M24 10 L31 14 L26 20" />
            </svg>
            {t('hero_avail')}
          </p>
        </div>
        )}
      </div>
    </section>
  )
}

export default Hero
