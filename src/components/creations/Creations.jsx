import React from 'react'
import { useTranslation } from 'react-i18next'
import Frame from '../frame/Frame'
import './creations.css'

// Pour ajouter une image : déposer le fichier dans public/creations/ et renseigner `src`.
const FILM = { src: null }

const PIECES = [
  { id: 'poulpix', src: null, captionKey: 'creations_piece_poulpix' },
  { id: 'watercolor', src: null, captionKey: 'creations_piece_watercolor' },
  { id: 'sketch', src: null, captionKey: 'creations_piece_sketch' }
]

const Creations = () => {
  const { t } = useTranslation()

  return (
    <section className="creations section" id="creations">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">{t('creations_title')}</h2>
          <span className="hand">{t('creations_tools')}</span>
        </div>

        <div className="creations__film">
          <Frame src={FILM.src} alt={t('creations_film_title')} className="creations__film-frame" />
          <div className="creations__film-text">
            <h3 className="creations__film-title">{t('creations_film_title')}</h3>
            <p>{t('creations_film_text')}</p>
            <span className="creations__film-status hand">{t('creations_film_status')}</span>
          </div>
        </div>

        <div className="creations__pieces">
          {PIECES.map((piece) => (
            <figure key={piece.id} className="creations__piece">
              <Frame src={piece.src} alt={t(piece.captionKey)} className="creations__piece-frame" />
              <figcaption>{t(piece.captionKey)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Creations
