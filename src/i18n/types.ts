import type { FaqItem, Product, SpecRow } from '../types'

export type Language = 'uk' | 'en'

export interface LanguageOption {
  id: Language
  code: string
  label: string
}

export interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: Translations
  product: Product
  languages: LanguageOption[]
}

export interface Translations {
  meta: {
    title: string
    description: string
  }
  header: {
    skipToContent: string
    navAria: string
    menuAria: string
    navHoodie: string
    navFit: string
    navSpecs: string
    navFaq: string
    megaCol1Title: string
    megaCol1Links: Array<{ label: string; desc: string; href: string }>
    megaCol2Title: string
    megaCol2Links: Array<{ label: string; desc: string; href: string }>
    megaCardTitle: string
    megaCardDesc: string
    megaCardAlt: string
    order: string
    switchLangLabel: string
    languageSwitcherAria: string
  }
  hero: {
    title: string
    lead: string
    primaryCta: string
    secondaryCta: string
    photoAlt: string
  }
  details: {
    title: string
    lead: string
    linkLabel: string
    photoLeftAlt: string
    photoLeftAria: string
    photoRightAlt: string
    photoRightAria: string
  }
  craft: {
    title: string
    statementBefore: string
    statementStrong: string
    statementAfter: string
    photoAlt: string
  }
  fit: {
    title: string
    lead: string
    points: string[]
    linkLabel: string
    photoAlt: string
  }
  specs: {
    title: string
    lead: string
    photoAlt: string
    rows: SpecRow[]
  }
  order: {
    title: string
    lead: string
    colorLabel: string
    quantityLabel: string
    decreaseQtyAria: string
    increaseQtyAria: string
    priceUnit: string
    nameLabel: string
    nameError: string
    phoneLabel: string
    phoneError: string
    sizeLabel: string
    sizePlaceholder: string
    sizeError: string
    paymentLabel: string
    payCod: string
    payCard: string
    cityLabel: string
    cityError: string
    branchLabel: string
    branchError: string
    submitCta: string
    submitting: string
    replyNote: string
    fixOne: string
    fixMany: (n: number) => string
    cardRedirectPending: string
    paymentError: string
  }
  faq: {
    title: string
    lead: string
    linkLabel: string
    items: FaqItem[]
  }
  footer: {
    closeTitle: string
    closeLead: string
    closeCta: string
    lede: string
    col1Title: string
    col1Links: Array<{ label: string; href: string }>
    col2Title: string
    col2Links: Array<{ label: string; href: string }>
    col3Title: string
    col3Links: Array<{ label: string; href: string }>
    col4Title: string
    col4Links: Array<{ label: string; href: string }>
    copyright: (year: number) => string
    creditsLabel: string
  }
  product: Product
}
