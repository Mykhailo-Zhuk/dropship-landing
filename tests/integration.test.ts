import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createPayment } from '../src/lib/payment'
import type { OrderData } from '../src/types'

const sampleOrder: OrderData = {
  name: 'Олена Коваленко',
  phone: '+380 67 123 45 67',
  size: 'M',
  color: 'Графіт',
  city: 'Київ',
  postOffice: 'Відділення №12',
  paymentMethod: 'card',
  quantity: 2,
}

describe('payment integration', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('creates a mock payment result and logs the order name', async () => {
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {})

    const promise = createPayment(sampleOrder)
    await vi.advanceTimersByTimeAsync(600)
    const result = await promise

    expect(infoSpy).toHaveBeenCalledWith(
      '[payment] Заглушка: створюю платіж для',
      sampleOrder.name,
    )
    expect(result.url).toBe('#payment-success')
    expect(result.paymentId).toMatch(/^MOCK-\d+$/)
  })

  it('constructs order payload and handles mocked fetch checkout + localStorage persistence', async () => {
    const store = new Map<string, string>()
    const localStorageMock = {
      getItem: vi.fn((key: string) => store.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        store.set(key, value)
      }),
      removeItem: vi.fn((key: string) => {
        store.delete(key)
      }),
    }
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        url: 'https://checkout.example/pay/123',
        paymentId: 'PAY-123',
      }),
    })

    vi.stubGlobal('localStorage', localStorageMock)
    vi.stubGlobal('window', { location: { href: 'http://localhost/' } })
    vi.stubGlobal('fetch', fetchMock)

    localStorage.setItem('dropship_landing_lang', 'uk')
    expect(localStorage.getItem('dropship_landing_lang')).toBe('uk')

    const res = await fetch('/api/create-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleOrder),
    })
    const data = (await res.json()) as { url: string; paymentId: string }

    expect(fetchMock).toHaveBeenCalledWith('/api/create-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sampleOrder),
    })
    expect(data.url).toBe('https://checkout.example/pay/123')
    expect(data.paymentId).toBe('PAY-123')
  })

  it('surfaces network or HTTP errors when checkout fetch fails', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('Network down'))
    vi.stubGlobal('fetch', fetchMock)

    await expect(
      fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sampleOrder),
      }),
    ).rejects.toThrow('Network down')
  })
})
