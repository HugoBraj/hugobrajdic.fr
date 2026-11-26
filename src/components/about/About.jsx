import React from 'react'
import { useTranslation } from 'react-i18next'
import Frame from '../frame/Frame'
import './about.css'

// Renseigner le chemin d'une photo (dans public/) pour afficher le portrait.
const PHOTO = null

const About = () => {
  const { t } = useTranslation()

  return (
    <section className="about section" id="about">
      <div className={`about__container wrap ${PHOTO ? 'about__container--photo' : ''}`}>
        {PHOTO && <Frame src={PHOTO} alt="Hugo Brajdic" className="about__portrait" />}
        <div className="about__text">
          <p className="about__vision">{t('about_vision')}</p>
          <p className="about__bio">{t('about_bio')}</p>
          <p>
            <a className="link" href="/Hugo_Brajdic_CV.pdf" target="_blank" rel="noreferrer">
              {t('about_cv')}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
