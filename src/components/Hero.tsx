import type { CSSProperties } from 'react'
import { useLanguage } from '../i18n'

const HERO_IMG_STYLE = {
  '--ly-pos': '62% 45%',
  '--ly-pos-phone': '60% 42%',
} as CSSProperties

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      className="hero hero--photo"
      data-enter
      data-calm="left"
      aria-labelledby="hero-h"
    >
      <picture className="hero__bg" data-phone-fill>
        <source
          media="(max-width: 639px)"
          srcSet="assets/img/photo-f146147348-780x975.webp 780w"
          sizes="100vw"
        />
        <img
          src="assets/img/photo-f146147348.webp"
          srcSet="assets/img/photo-f146147348-500.webp 500w, assets/img/photo-f146147348-960.webp 960w, assets/img/photo-f146147348-1280.webp 1280w, assets/img/photo-f146147348.webp 1920w"
          sizes="100vw"
          width={1920}
          height={1280}
          alt={t.hero.photoAlt}
          style={HERO_IMG_STYLE}
          fetchPriority="high"
          decoding="async"
          data-source="stand-in"
          data-subject="graphite oversize hoodie outdoors"
        />
      </picture>
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__text">
            <h1 id="hero-h">{t.hero.title}</h1>
            <p className="hero__lead">{t.hero.lead}</p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#order">
                {t.hero.primaryCta}
              </a>
              <a className="btn btn--secondary" href="#details">
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
