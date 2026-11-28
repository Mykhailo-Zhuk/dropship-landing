import { useLanguage } from '../i18n'

export function SpecsSection() {
  const { t } = useLanguage()

  return (
    <section className="section" id="specs" aria-labelledby="specs-h">
      <div className="wrap">
        <div className="grid fill">
          <div className="span-6 stack-5">
            <h2 id="specs-h">{t.specs.title}</h2>
            <p className="t-lead">{t.specs.lead}</p>
            <ul className="rows rows--spec">
              {t.specs.rows.map((row) => (
                <li key={row.label}>
                  <span className="rows__name">{row.label}</span>
                  <span className="rows__value">{row.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="pl-photo specs-media span-6 start-7">
            <img
              src="assets/img/photo-f106812995.webp"
              srcSet="assets/img/photo-f106812995-960.webp 960w, assets/img/photo-f106812995.webp 1280w"
              sizes="(max-width: 1023px) 100vw, 50vw"
              width={1280}
              height={1707}
              alt={t.specs.photoAlt}
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject="cotton knit fabric close-up"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
