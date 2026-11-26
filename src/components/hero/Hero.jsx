import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import "./hero.css"

const Hero = () => {
  const { t } = useTranslation()

  return (
    <section className="hero" id="hero">
      <div className="hero__container wrap">
        <h1 className="hero__name">Hugo Brajdic</h1>

        <p className="hero__thesis">
          {t('hero_thesis_before')}
          <span className="hero__word">
            {t('hero_thesis_word')}
            <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 8 C 20 3, 45 10, 62 6 S 90 3, 98 7" />
            </svg>
          </span>
          {t('hero_thesis_after')}
        </p>

        <div className="hero__foot">
          <Link to="/#works" className="btn sketch">{t('hero_cta_works')}</Link>
          <a href="/Hugo_Brajdic_CV.pdf" className="btn btn--quiet sketch" target="_blank" rel="noreferrer">
            {t('hero_cta_cv')}
          </a>
          <p className="hero__avail hand">
            <svg viewBox="0 0 34 24" aria-hidden="true">
              <path d="M2 4 C 10 18, 20 20, 31 14 M24 10 L31 14 L26 20" />
            </svg>
            {t('hero_avail')}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
