import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { projects } from '../projects/data'
import Frame from '../frame/Frame'
import './works.css'

const Works = () => {
  const { t } = useTranslation()

  return (
    <section className="works section" id="works">
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title">{t('works_title')}</h2>
        </div>

        <div className="works__grid">
          {projects.map((project) => (
            <Link key={project.id} to={`/project/${project.id}`} className="work">
              <Frame
                src={project.cover}
                alt={t(project.titleKey)}
                light={project.coverLight}
                className="work__frame"
              />
              <div className="work__text">
                <div className="work__top">
                  <h3 className="work__title">{t(project.titleKey)}</h3>
                  <span className="work__year">{project.place} · {project.year}</span>
                </div>
                <p className="work__summary">{t(project.summaryKey)}</p>
                <span className="work__tech">{project.tech.slice(0, 2).join(', ')}</span>
              </div>
            </Link>
          ))}
        </div>

        <a className="works__more link" href="https://github.com/HugoBraj" target="_blank" rel="noreferrer">
          {t('works_more')}
        </a>
      </div>
    </section>
  )
}

export default Works
