import { useLanguage } from '../i18n'

export function DetailsSection() {
  const { t } = useLanguage()

  return (
    <section className="section details-pair" id="details" aria-labelledby="details-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <div>
            <h2 id="details-h">{t.details.title}</h2>
            <p>{t.details.lead}</p>
          </div>
          <a className="link" href="#specs">
            {t.details.linkLabel}
          </a>
        </div>
        <div className="grid">
          <a
            className="tile span-6"
            href="#order"
            aria-label={t.details.photoLeftAria}
          >
            <div className="tile__media">
              <img
                src="assets/img/photo-f146147352.webp"
                srcSet="assets/img/photo-f146147352-960.webp 960w, assets/img/photo-f146147352.webp 1280w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={1280}
                height={853}
                alt={t.details.photoLeftAlt}
                style={{ objectPosition: '22% 30%' }}
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="heavy fleece hood detail"
              />
            </div>
          </a>
          <a
            className="tile span-6"
            href="#specs"
            aria-label={t.details.photoRightAria}
          >
            <div className="tile__media">
              <img
                src="assets/img/photo-f61697262.webp"
                srcSet="assets/img/photo-f61697262-960.webp 960w, assets/img/photo-f61697262.webp 1280w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={1280}
                height={853}
                alt={t.details.photoRightAlt}
                style={{ objectPosition: '72% 40%' }}
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="layered hood outdoors"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
