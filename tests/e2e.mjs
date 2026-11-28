import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { chromium } = require(
  '/home/mykhailo-zhuk/.local/share/mise/installs/npm-playwright/latest/node_modules/playwright',
)

const BASE_URL = 'http://127.0.0.1:4173/'

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // Server not listening yet
    }
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`)
}

async function run() {
  const server = spawn(
    'npx',
    ['vite', 'preview', '--port', '4173', '--host', '127.0.0.1', '--strictPort'],
    {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: true,
    },
  )

  let browser
  try {
    await waitForServer(BASE_URL)

    browser = await chromium.launch({
      executablePath: '/usr/bin/chromium',
      args: ['--no-sandbox'],
    })

    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
    })
    const page = await context.newPage()

    const consoleErrors = []
    const pageErrors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })
    page.on('pageerror', (err) => {
      pageErrors.push(err.message)
    })

    await page.goto(BASE_URL, { waitUntil: 'networkidle' })

    // 1. Verify English default
    const initialLang = await page.evaluate(() => document.documentElement.lang)
    assert.equal(initialLang, 'en', 'Default document language should be en')

    // 2. Switch language to Ukrainian
    const langBtn = page.locator('header .nav__actions button[type="button"]')
    await langBtn.click()
    const updatedLang = await page.evaluate(() => document.documentElement.lang)
    assert.equal(updatedLang, 'uk', 'Language should switch to uk after click')

    // 3. Select a color swatch
    const swatches = page.locator('#order .order-swatches button.swatch')
    const swatchCount = await swatches.count()
    assert.equal(swatchCount, 4, 'Should render 4 color swatches')
    await swatches.nth(1).click()
    const secondPressed = await swatches.nth(1).getAttribute('aria-pressed')
    assert.equal(secondPressed, 'true', 'Selected swatch should have aria-pressed=true')

    // 4. Test order form validation on empty submit
    const submitBtn = page.locator('#order form button[type="submit"]')
    await submitBtn.click()
    const statusAfterInvalid = await page.locator('#order [data-form-status]').textContent()
    assert.ok(
      statusAfterInvalid && statusAfterInvalid.trim().length > 0,
      'Invalid submit should populate form status message',
    )

    // 5. Fill valid form and submit with card payment
    await page.fill('#f-name', 'Олена Коваленко')
    await page.fill('#f-phone', '+380 67 123 45 67')
    await page.selectOption('#f-size', 'M')
    await page.selectOption('#f-payment', 'card')
    await page.fill('#f-city', 'Київ')
    await page.fill('#f-branch', 'Відділення №12')
    await submitBtn.click()

    await page.waitForFunction(() => {
      const el = document.querySelector('#order [data-form-status]')
      return el && el.textContent && el.textContent.includes('LiqPay')
    })
    const statusAfterSubmit = await page.locator('#order [data-form-status]').textContent()
    assert.ok(
      statusAfterSubmit && statusAfterSubmit.includes('LiqPay'),
      'Card submit should display card redirect pending message',
    )

    // 6. Verify zero horizontal overflow on desktop and mobile
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    assert.equal(desktopOverflow, false, 'Desktop viewport should have no horizontal overflow')

    await page.setViewportSize({ width: 390, height: 844 })
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    assert.equal(mobileOverflow, false, 'Mobile viewport should have no horizontal overflow')

    assert.deepEqual(consoleErrors, [], `Console errors found: ${consoleErrors.join('; ')}`)
    assert.deepEqual(pageErrors, [], `Page errors found: ${pageErrors.join('; ')}`)

    console.log('E2E_PASS: all 6 assertions passed with 0 console/page errors')
  } finally {
    if (browser) {
      await browser.close()
    }
    try {
      process.kill(-server.pid, 'SIGTERM')
    } catch {
      server.kill('SIGTERM')
    }
  }
}

run().catch((err) => {
  console.error('E2E_FAIL:', err)
  process.exit(1)
})
