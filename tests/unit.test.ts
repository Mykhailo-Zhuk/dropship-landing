import { describe, expect, it } from 'vitest'
import {
  FAQS_UK,
  PRODUCT,
  PRODUCT_COLORS_EN,
  PRODUCT_COLORS_UK,
  SPECS_UK,
} from '../src/data/product'
import { LANGUAGES, translations } from '../src/i18n/translations'

const PHONE_PATTERN = /^[+\d\s().-]{10,18}$/

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object') {
    return [prefix]
  }
  if (Array.isArray(obj)) {
    return [`${prefix}[]`]
  }
  return Object.entries(obj).flatMap(([key, value]) =>
    collectKeys(value, prefix ? `${prefix}.${key}` : key),
  )
}

describe('translations', () => {
  it('defines both uk and en language options', () => {
    expect(LANGUAGES.map((l) => l.id)).toEqual(['uk', 'en'])
    expect(Object.keys(translations).sort()).toEqual(['en', 'uk'])
  })

  it('has matching structure and keys between uk and en', () => {
    const ukKeys = collectKeys(translations.uk).sort()
    const enKeys = collectKeys(translations.en).sort()
    expect(enKeys).toEqual(ukKeys)
  })

  it('provides non-empty hero and order copy in both languages', () => {
    for (const lang of ['uk', 'en'] as const) {
      const t = translations[lang]
      expect(t.hero.title.trim().length).toBeGreaterThan(0)
      expect(t.hero.lead.trim().length).toBeGreaterThan(0)
      expect(t.hero.primaryCta.trim().length).toBeGreaterThan(0)
      expect(t.order.title.trim().length).toBeGreaterThan(0)
      expect(t.order.submitCta.trim().length).toBeGreaterThan(0)
      expect(t.order.priceUnit).toBe('₴')
      expect(t.order.fixMany(3)).toContain('3')
      expect(t.footer.copyright(2026)).toContain('2026')
    }
  })

  it('keeps matching array lengths for navigation, specs, and faq items', () => {
    expect(translations.en.specs.rows).toHaveLength(SPECS_UK.length)
    expect(translations.en.faq.items).toHaveLength(FAQS_UK.length)
    expect(translations.en.fit.points).toHaveLength(translations.uk.fit.points.length)
    expect(translations.en.header.megaCol1Links).toHaveLength(
      translations.uk.header.megaCol1Links.length,
    )
    expect(translations.en.header.megaCol2Links).toHaveLength(
      translations.uk.header.megaCol2Links.length,
    )
  })
})

describe('product data and order validation helpers', () => {
  it('keeps consistent pricing, sizes, and colors across locales', () => {
    const expectedSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    const expectedColorIds = ['graphite', 'black', 'olive', 'sand']

    expect(PRODUCT.price).toBe(1290)
    expect(PRODUCT.oldPrice).toBe(1890)
    expect(PRODUCT.sizes).toEqual(expectedSizes)

    expect(translations.uk.product.price).toBe(1290)
    expect(translations.en.product.price).toBe(1290)
    expect(translations.uk.product.sizes).toEqual(expectedSizes)
    expect(translations.en.product.sizes).toEqual(expectedSizes)

    expect(PRODUCT_COLORS_UK.map((c) => c.id)).toEqual(expectedColorIds)
    expect(PRODUCT_COLORS_EN.map((c) => c.id)).toEqual(expectedColorIds)
  })

  it('defines valid hex codes and image metadata for every color swatch', () => {
    for (const color of [...PRODUCT_COLORS_UK, ...PRODUCT_COLORS_EN]) {
      expect(color.hex).toMatch(/^#[0-9a-f]{6}$/i)
      expect(color.image).toMatch(/^assets\/img\/.+\.webp$/)
      expect(color.width).toBeGreaterThan(0)
      expect(color.height).toBeGreaterThan(0)
      expect(color.alt.trim().length).toBeGreaterThan(0)
    }
  })

  it('validates Ukrainian phone numbers and quantity totals', () => {
    expect(PHONE_PATTERN.test('+380 67 123 45 67')).toBe(true)
    expect(PHONE_PATTERN.test('0671234567')).toBe(true)
    expect(PHONE_PATTERN.test('12345')).toBe(false)
    expect(PHONE_PATTERN.test('invalid-phone')).toBe(false)

    const qty = 3
    expect(PRODUCT.price * qty).toBe(3870)
    expect((PRODUCT.oldPrice ?? 0) * qty).toBe(5670)
  })
})
