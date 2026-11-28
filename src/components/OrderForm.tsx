import { useState, type FormEvent } from 'react'
import { useLanguage } from '../i18n'
import { createPayment } from '../lib/payment'
import type { OrderData, ProductColor } from '../types'

export function OrderForm() {
  const { t, product, lang } = useLanguage()
  const locale = lang === 'uk' ? 'uk-UA' : 'en-US'

  const [selectedColorId, setSelectedColorId] = useState<ProductColor['id']>('graphite')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [size, setSize] = useState('')
  const [city, setCity] = useState('')
  const [postOffice, setPostOffice] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod')
  const [quantity, setQuantity] = useState(1)
  const [sending, setSending] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0]
  const totalPrice = (product.price * quantity).toLocaleString(locale)
  const oldTotalPrice = product.oldPrice
    ? (product.oldPrice * quantity).toLocaleString(locale)
    : null

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget
    if (!form.checkValidity()) {
      e.preventDefault()
      return
    }

    if (paymentMethod === 'card') {
      e.preventDefault()
      setSending(true)
      setStatusMessage(t.order.submitting)
      try {
        const order: OrderData = {
          name: name.trim(),
          phone: phone.trim(),
          size,
          color: activeColor.label,
          city: city.trim(),
          postOffice: postOffice.trim(),
          paymentMethod,
          quantity,
        }
        const payment = await createPayment(order)
        if (
          payment.url.startsWith('http://') ||
          payment.url.startsWith('https://')
        ) {
          window.location.href = payment.url
          return
        }
        setStatusMessage(t.order.cardRedirectPending)
      } catch {
        setStatusMessage(t.order.paymentError)
      } finally {
        setSending(false)
      }
    }
  }

  return (
    <section className="section" id="order" aria-labelledby="order-h">
      <div className="wrap">
        <div className="grid fill">
          <div className="span-6 order-col">
            <div className="order-head">
              <h2 id="order-h">{t.order.title}</h2>
              <p className="t-lead">{t.order.lead}</p>
            </div>

            <div role="group" aria-label={t.order.colorLabel}>
              <div className="order-swatches">
                {product.colors.map((c) => {
                  const active = c.id === activeColor.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className="swatch"
                      aria-pressed={active}
                      onClick={() => setSelectedColorId(c.id)}
                    >
                      <span
                        className="swatch__dot"
                        style={{ background: c.hex }}
                        aria-hidden="true"
                      />
                      {c.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="order-summary">
              <div className="order-price">
                <span className="t-stat">
                  {totalPrice}&nbsp;{t.order.priceUnit}
                </span>
                {oldTotalPrice && (
                  <span className="order-price__old">
                    {oldTotalPrice}&nbsp;{t.order.priceUnit}
                  </span>
                )}
              </div>
              <div className="qty" role="group" aria-label={t.order.quantityLabel}>
                <button
                  type="button"
                  className="qty__btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={t.order.decreaseQtyAria}
                >
                  −
                </button>
                <span className="qty__val">{quantity}</span>
                <button
                  type="button"
                  className="qty__btn"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label={t.order.increaseQtyAria}
                >
                  +
                </button>
              </div>
            </div>

            <form
              className="form"
              action="mailto:orders@mist-ua.example"
              method="post"
              encType="text/plain"
              data-fix={t.order.fixMany(0).replace('0', '{n}')}
              onSubmit={handleSubmit}
              noValidate
            >
              <input type="hidden" name="color" value={activeColor.label} />
              <input type="hidden" name="quantity" value={String(quantity)} />

              <div className="field">
                <label htmlFor="f-name">{t.order.nameLabel}</label>
                <input
                  id="f-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  minLength={2}
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-describedby="f-name-err"
                />
                <p className="field__error" id="f-name-err" hidden>
                  {t.order.nameError}
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-phone">{t.order.phoneLabel}</label>
                <input
                  id="f-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[+\d\s\(\).\-]{10,18}"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-describedby="f-phone-err"
                />
                <p className="field__error" id="f-phone-err" hidden>
                  {t.order.phoneError}
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-size">{t.order.sizeLabel}</label>
                <select
                  id="f-size"
                  name="size"
                  required
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  aria-describedby="f-size-err"
                >
                  <option value="">{t.order.sizePlaceholder}</option>
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <p className="field__error" id="f-size-err" hidden>
                  {t.order.sizeError}
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-payment">{t.order.paymentLabel}</label>
                <select
                  id="f-payment"
                  name="paymentMethod"
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value === 'card' ? 'card' : 'cod')
                  }
                >
                  <option value="cod">{t.order.payCod}</option>
                  <option value="card">{t.order.payCard}</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="f-city">{t.order.cityLabel}</label>
                <input
                  id="f-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  minLength={2}
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-describedby="f-city-err"
                />
                <p className="field__error" id="f-city-err" hidden>
                  {t.order.cityError}
                </p>
              </div>

              <div className="field">
                <label htmlFor="f-branch">{t.order.branchLabel}</label>
                <input
                  id="f-branch"
                  name="postOffice"
                  type="text"
                  autoComplete="off"
                  minLength={2}
                  required
                  value={postOffice}
                  onChange={(e) => setPostOffice(e.target.value)}
                  aria-describedby="f-branch-err"
                />
                <p className="field__error" id="f-branch-err" hidden>
                  {t.order.branchError}
                </p>
              </div>

              <div className="btn-row">
                <button
                  className="btn btn--primary"
                  type="submit"
                  disabled={sending}
                >
                  {sending ? t.order.submitting : t.order.submitCta}
                </button>
              </div>
              <p className="form__status" role="status" data-form-status>
                {statusMessage}
              </p>
              <p className="t-body">{t.order.replyNote}</p>
            </form>
          </div>

          <div className="frame frame--photo frame--fill span-6 start-7">
            <img
              className="frame__img"
              src={activeColor.image}
              srcSet={activeColor.srcSet}
              sizes="(max-width: 1023px) 100vw, 50vw"
              width={activeColor.width}
              height={activeColor.height}
              alt={activeColor.alt}
              style={{ objectPosition: '50% 28%' }}
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject={`hoodie color ${activeColor.id}`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
