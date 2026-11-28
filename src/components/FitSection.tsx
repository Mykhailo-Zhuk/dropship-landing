import { useLanguage } from '../i18n'

export function FitSection() {
  const { t } = useLanguage()

  return (
    <section className="section ground-inverse" id="fit" aria-labelledby="fit-h">
      <div className="wrap">
        <div className="grid fill">
          <div className="span-6 stack-5">
            <h2 id="fit-h">{t.fit.title}</h2>
            <p className="t-lead">{t.fit.lead}</p>
            <ul className="rows rows--spec">
              {t.fit.points.map((point) => (
                <li key={point}>
                  <span className="rows__name">{point}</span>
                </li>
              ))}
            </ul>
            <p>
              <a className="link" href="#order">
                {t.fit.linkLabel}
              </a>
            </p>
          </div>
          <div className="frame frame--photo frame--fill span-6 start-7">
            <img
              className="frame__img"
              src="assets/img/photo-f62336521-960.webp"
              srcSet="assets/img/photo-f62336521-960.webp 960w"
              sizes="(max-width: 1023px) 100vw, 50vw"
              width={960}
              height={1433}
              alt={t.fit.photoAlt}
              style={{ objectPosition: '60% 42%' }}
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject="oversize hoodie worn outdoors"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
