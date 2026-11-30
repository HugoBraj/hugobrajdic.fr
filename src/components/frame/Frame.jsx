import React from 'react'
import { useTranslation } from 'react-i18next'
import SketchBox from '../sketch/SketchBox'

/**
 * Cadre « dessiné à la main » autour d'une image.
 * Sans image, affiche une mention manuscrite « image à venir ».
 */
const Frame = ({ src, alt = '', light = false, className = '', placeholder }) => {
  const { t } = useTranslation()

  return (
    <div className={`frame ${className}`}>
      <div className={`frame__in ${light ? 'frame__in--light' : ''}`}>
        {src ? (
          <img src={src} alt={alt} loading="lazy" />
        ) : (
          <span className="frame__placeholder hand">{placeholder || t('placeholder_image')}</span>
        )}
      </div>
      <SketchBox />
    </div>
  )
}

export default Frame
