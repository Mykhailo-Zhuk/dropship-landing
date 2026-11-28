import { useLanguage } from '../i18n'

export function Header() {
  const { lang, setLang, t } = useLanguage()
  const nextLang = lang === 'uk' ? 'en' : 'uk'

  return (
    <header className="nav">
      <a className="skip-link" href="#top">
        {t.header.skipToContent}
      </a>
      <div className="wrap nav__bar">
        <a className="nav__logo" href="#top">
          <span className="mark mark--initial" aria-hidden="true">
            M
          </span>
          MIST.UA
        </a>
        <nav className="nav__links" aria-label={t.header.navAria}>
          <div className="nav__item">
            <a className="nav__link" href="#details">
              {t.header.navHoodie}{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">{t.header.megaCol1Title}</p>
                  {t.header.megaCol1Links.map((item) => (
                    <a key={item.href} href={item.href}>
                      {item.label}
                      <span>{item.desc}</span>
                    </a>
                  ))}
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">{t.header.megaCol2Title}</p>
                  {t.header.megaCol2Links.map((item) => (
                    <a key={item.href} href={item.href}>
                      {item.label}
                      <span>{item.desc}</span>
                    </a>
                  ))}
                </div>
                <a className="menu-card span-3 start-10" href="#order">
                  <div className="panel">
                    <img
                      className="frame__img"
                      src="assets/img/photo-f146147354-960.webp"
                      srcSet="assets/img/photo-f146147354-500.webp 500w, assets/img/photo-f146147354-960.webp 960w"
                      sizes="302px"
                      width={960}
                      height={1433}
                      alt={t.header.megaCardAlt}
                      loading="lazy"
                      decoding="async"
                      data-source="stand-in"
                      data-subject="black hoodie hood"
                    />
                  </div>
                  <span className="t-card">{t.header.megaCardTitle}</span>
                  <span className="t-small muted">{t.header.megaCardDesc}</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#fit">
              {t.header.navFit}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#specs">
              {t.header.navSpecs}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#faq">
              {t.header.navFaq}
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <button
            type="button"
            className="nav__link"
            onClick={() => setLang(nextLang)}
            aria-label={t.header.languageSwitcherAria}
          >
            {t.header.switchLangLabel}
          </button>
          <a className="btn btn--primary" href="#order">
            {t.header.order}
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label={t.header.menuAria}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  )
}
