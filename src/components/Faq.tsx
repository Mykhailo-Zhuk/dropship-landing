import { useLanguage } from '../i18n'

export function Faq() {
  const { t } = useLanguage()

  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-6 stack-5">
            <h2 id="faq-h">{t.faq.title}</h2>
            <p className="t-lead">{t.faq.lead}</p>
            <p>
              <a className="link" href="#order">
                {t.faq.linkLabel}
              </a>
            </p>
          </div>
          <div className="faq span-6 start-7">
            {t.faq.items.map((item) => (
              <div key={item.id} className="faq__item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
