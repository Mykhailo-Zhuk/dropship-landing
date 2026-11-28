import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n'

export function CraftStatement() {
  const { lang, t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const initialLang = useRef(lang)

  useEffect(() => {
    if (lang === initialLang.current) return
    const el = sectionRef.current
    if (!el) return
    const url = new URL('assets/moments/moments.js', document.baseURI).href
    void import(/* @vite-ignore */ url)
      .then((m: { mount?: (node: HTMLElement) => Promise<unknown> }) => m.mount?.(el))
      .catch(() => {
        // Fallback: text stays visible in ink
      })
  }, [lang])

  return (
    <section
      key={lang}
      ref={sectionRef}
      className="section statement"
      id="craft"
      data-moment="word-highlight"
      aria-label={t.craft.title}
    >
      <div className="wrap">
        <div className="craft-head">
          <p className="t-label">{t.craft.title}</p>
          <p className="mo-wh__text">
            {t.craft.statementBefore}
            <strong>{t.craft.statementStrong}</strong>
            {t.craft.statementAfter}
          </p>
        </div>
        <figure className="pl-photo craft-media">
          <img
            src="assets/img/photo-f110485976-960.webp"
            srcSet="assets/img/photo-f110485976-960.webp 960w"
            sizes="100vw"
            width={960}
            height={960}
            alt={t.craft.photoAlt}
            loading="lazy"
            decoding="async"
            data-source="stand-in"
            data-subject="graphite brushed fleece texture"
          />
        </figure>
      </div>
    </section>
  )
}
