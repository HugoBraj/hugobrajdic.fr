import React, { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SketchBox from '../sketch/SketchBox'
import './contact.css'

const EMAIL = 'contact@hugobrajdic.fr'

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hugo-brajdic-b655b2235/' },
  { label: 'GitHub', href: 'https://github.com/HugoBraj' },
  { label: 'Instagram', href: 'https://www.instagram.com/hugo_braj/' }
]

const Contact = () => {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const emailRef = useRef(null)

  const selectEmail = () => {
    const range = document.createRange()
    range.selectNodeContents(emailRef.current)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch (e) {
      selectEmail()
    }
  }

  return (
    <section className="contact section" id="contact">
      <div className="contact__container wrap">
        <p className="contact__lead hand">{t('contact_lead')}</p>

        <div className="contact__mail">
          <a href={`mailto:${EMAIL}`} ref={emailRef} className="contact__address">{EMAIL}</a>
          <button type="button" className="contact__copy" onClick={handleCopy}>
            {copied ? t('contact_copied') : t('contact_copy')}
            <SketchBox />
          </button>
        </div>

        <ul className="contact__socials">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
