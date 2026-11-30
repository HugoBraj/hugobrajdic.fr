import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { projects } from './data'
import MediaCarousel from './MediaCarousel'
import SketchBox from '../sketch/SketchBox'
import './project-detail.css'

const ProjectDetail = () => {
  const { t } = useTranslation()
  const { id } = useParams()

  const project = projects.find((p) => p.id === parseInt(id, 10))

  if (!project) {
    return (
      <section className="project-detail section">
        <div className="project-detail__container wrap">
          <Link to="/#works" className="project-detail__back">{t('project_detail_back')}</Link>
          <p className="project-detail__not-found">{t('project_detail_not_found')}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="project-detail section">
      <article className="project-detail__container wrap">
        <Link to="/#works" className="project-detail__back">{t('project_detail_back')}</Link>

        <header className="project-detail__header">
          <span className="project-detail__meta hand">{project.place} · {project.year}</span>
          <h1 className="project-detail__title">{t(project.titleKey)}</h1>
          <p className="project-detail__summary">{t(project.summaryKey)}</p>
        </header>

        <p className="project-detail__description">{t(project.descriptionKey)}</p>

        <dl className="project-detail__facts">
          <div>
            <dt>{t('project_detail_tech')}</dt>
            <dd>{project.tech.join(', ')}</dd>
          </div>
        </dl>

        {project.href && (
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn btn--fill project-detail__cta">
            {t('project_detail_link')}
            <SketchBox fill />
          </a>
        )}

        {project.images && project.images.length > 0 && (
          <div className="project-detail__gallery">
            <h2 className="project-detail__gallery-title">{t('project_detail_gallery')}</h2>
            <MediaCarousel images={project.images} />
          </div>
        )}
      </article>
    </section>
  )
}

export default ProjectDetail
