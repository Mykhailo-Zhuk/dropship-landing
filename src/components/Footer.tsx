import { useLanguage } from '../i18n'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer
      className="footer closing footer--dark ground-inverse"
      id="contact"
      aria-labelledby="close-h"
    >
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{t.footer.closeTitle}</h2>
            <p>{t.footer.closeLead}</p>
          </div>
          <a className="btn btn--primary btn--xl" href="#order">
            {t.footer.closeCta}
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>

        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="footer__mark" href="#top">
                <span className="mark mark--initial" aria-hidden="true">
                  M
                </span>
                MIST.UA
              </a>
              <p className="footer__lede">{t.footer.lede}</p>
            </div>
            <div className="span-2 footer__col">
              <h3>{t.footer.col1Title}</h3>
              <ul>
                {t.footer.col1Links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t.footer.col2Title}</h3>
              <ul>
                {t.footer.col2Links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t.footer.col3Title}</h3>
              <ul>
                {t.footer.col3Links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t.footer.col4Title}</h3>
              <ul>
                {t.footer.col4Links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer__legal">
            <span>{t.footer.copyright(year)}</span>
            <div className="socials" />
            <a className="credits" href="credits.html">
              {t.footer.creditsLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
