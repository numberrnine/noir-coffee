import { test as base, expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

type Product = {
  id: string
  file: string
  thumb: string
  name: { ru: string; en: string }
  category: string
}
const items: Product[] = JSON.parse(
  readFileSync('assets-manifest.json', 'utf8'),
).items

const test = base.extend<{ browserErrors: void }>({
  browserErrors: [
    async ({ page }, use) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text())
      })
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
      })
      await use()
      expect(errors).toEqual([])
    },
    { auto: true },
  ],
})

async function language(page: Page, lang: 'ru' | 'en') {
  await page.locator('.toggle').click()
  await page
    .locator('header dialog')
    .getByRole('button', { name: lang === 'ru' ? 'Русский' : 'English' })
    .click()
  await page.keyboard.press('Escape')
  await expect(page.locator('html')).toHaveAttribute('lang', lang)
  await expect(page.locator('.toggle')).toBeFocused()
}

test('all routes, responsive navigation and lightbox', async ({
  page,
}, info) => {
  await page.goto('/')
  const mobile = info.project.name.endsWith('mobile')
  await expect(page.locator('.mast > nav')).toBeVisible({ visible: !mobile })
  for (const path of [
    '/menu',
    '/about',
    '/gallery',
    '/reservations',
    '/contacts',
    '/',
  ]) {
    if (mobile) await page.locator('.toggle').click()
    const nav = page.locator(mobile ? 'header dialog nav' : '.mast')
    const link = mobile
      ? 'a'
      : path === '/'
        ? ':scope > .word'
        : ':scope > nav a'
    await nav.locator(link + '[href="' + path + '"]').click()
    await expect(page).toHaveURL(path)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('header dialog')).toBeHidden()
    await page.evaluate(() => document.fonts.ready.then(() => true))
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    ).toBe(true)
    if (path === '/gallery') {
      await page.locator('.mosaic button').first().click()
      await page.keyboard.press('ArrowRight')
      await expect(page.locator('.viewer')).toContainText('2 / 5')
      await page.keyboard.press('Escape')
      await expect(page.locator('.viewer')).toBeHidden()
    }
  }
})

test('38 products, both image sizes, localization and categories', async ({
  page,
}) => {
  await page.goto('/menu')
  const cards = page.locator('article')
  await expect(cards).toHaveCount(38)
  expect(new Set(items.map((item) => item.id)).size).toBe(38)
  expect(new Set(items.map((item) => item.file)).size).toBe(38)
  const actual = await cards.evaluateAll(async (nodes) =>
    Promise.all(
      nodes.map(async (node) => {
        const image = node.querySelector('img')!
        image.loading = 'eager'
        await image.decode()
        return {
          file: image.getAttribute('src'),
          title: node.querySelector('h2')!.textContent,
          alt: image.alt,
          srcset: image.srcset,
          loaded: new URL(image.currentSrc).pathname,
        }
      }),
    ),
  )
  for (const item of items) {
    const card = actual.find((c) => c.file === item.file)!
    expect(card, item.id).toBeDefined()
    expect(card.alt).toBeTruthy()
    expect(card.title).toBe(
      item.category === 'signature' ? item.name.en : item.name.ru,
    )
    expect(card.srcset).toContain(item.thumb + ' 288w')
    expect([item.thumb, item.file]).toContain(card.loaded)
  }
  await page.evaluate(async (products) => {
    for (const product of products) {
      await Promise.all(
        [product.file, product.thumb].map(async (src) => {
          const img = new Image()
          img.src = src
          await img.decode()
          if (
            !img.naturalWidth ||
            img.naturalWidth * 5 !== img.naturalHeight * 4
          )
            throw Error(src)
        }),
      )
    }
  }, items)
  await language(page, 'en')
  await expect(page.locator('article h2')).toHaveText(
    actual.map((card) => items.find((i) => i.file === card.file)!.name.en),
  )
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  const filters = page.locator('.filters button')
  for (const [index, category] of [
    'all',
    'espressoBar',
    'signature',
    'coldBrew',
    'matchaTea',
    'desserts',
    'bakery',
    'breakfast',
  ].entries()) {
    await filters.nth(index).click()
    await expect(filters.nth(index)).toHaveAttribute('aria-pressed', 'true')
    const expected = items
      .filter((i) => category === 'all' || i.category === category)
      .map((i) => i.file)
      .sort()
    await expect(cards).toHaveCount(expected.length)
    expect(
      await cards
        .locator('img')
        .evaluateAll((images) =>
          images.map((i) => i.getAttribute('src')).sort(),
        ),
    ).toEqual(expected)
  }
  await language(page, 'ru')
  await expect(filters.first()).toHaveText('Всё меню')
})

test('reservation validation, closing boundary and demo-only submission', async ({
  page,
}) => {
  const writes: string[] = []
  page.on('request', (r) => {
    if (r.method() !== 'GET') writes.push(r.url())
  })
  await page.goto('/reservations')
  const time = page.locator('#res-time')
  const error = page.locator('#res-time-error')
  const success = page.locator('form [role=status]')
  const submit = page.locator('form button[type=submit]')
  await expect(page.locator('#res-time-hint')).toHaveText(
    'Часы работы: ежедневно 10:00–22:00',
  )
  await expect(page.locator('#res-times option')).toHaveCount(24)
  await expect(page.locator('#res-times option').last()).toHaveAttribute(
    'value',
    '21:30',
  )
  await submit.click()
  for (const field of ['date', 'time', 'name', 'phone'])
    await expect(page.locator('#res-' + field)).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  await page.fill('#res-date', '2000-01-01')
  await page.fill('#res-name', 'X')
  await page.fill('#res-phone', '123')
  await page.fill('#res-guests', '13')
  await time.fill('15:00')
  await submit.click()
  for (const field of ['date', 'phone', 'name', 'guests'])
    await expect(page.locator('#res-' + field)).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  await expect(success).toHaveCount(0)
  await page.fill('#res-date', '2099-05-15')
  await page.fill('#res-guests', '4')
  await page.fill('#res-name', 'Test')
  await page.fill('#res-phone', '+70000000000')
  for (const value of [
    '00:00',
    '06:00',
    '09:59',
    '10:00',
    '10:30',
    '15:00',
    '21:30',
    '21:59',
    '22:00',
    '22:01',
    '23:59',
    '',
  ]) {
    await test.step(value || 'empty', async () => {
      const valid = ['10:00', '10:30', '15:00', '21:30', '21:59'].includes(
        value,
      )
      await time.fill(value)
      await time.blur()
      await expect(time).toHaveAttribute('aria-invalid', String(!valid))
      await expect(success).toHaveCount(0)
      await submit.click()
      if (valid) {
        await expect(error).toBeEmpty()
        await expect(success).toContainText('Заявка никуда не отправлена')
      } else {
        await expect(error).toContainText(
          'NOIR работает ежедневно с 10:00 до 22:00',
        )
        await expect(success).toHaveCount(0)
      }
    })
  }
  await time.fill('10:00')
  await time.evaluate((el: HTMLInputElement) => {
    el.removeAttribute('max')
    el.value = '22:00'
    el.form!.requestSubmit()
  })
  await expect(time).toHaveAttribute('aria-invalid', 'true')
  await expect(success).toHaveCount(0)
  await language(page, 'en')
  await expect(error).toContainText('Invalid reservation time.')
  await expect(page.locator('#res-name')).toHaveValue('Test')
  await expect(page.locator('#res-guests')).toHaveValue('4')
  await time.fill('21:59')
  await expect(error).toBeEmpty()
  await submit.click()
  await expect(success).toContainText('Nothing was sent')
  expect(writes).toEqual([])
})

test('hero motion completes and reduced motion restores readable text', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const word = page.locator('.verse-word').first()
  await expect(word).toBeVisible()
  await expect(word).toHaveCSS('opacity', '1')
  await expect(page.locator('.choices a').last()).toHaveCSS('opacity', '1')
  await page.locator('.toggle').click()
  await expect(page.locator('header dialog nav a').last()).toHaveCSS(
    'opacity',
    '1',
  )
  await page.keyboard.press('Escape')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.verse-word')).toHaveCount(0)
  await expect(page.locator('.hero h1')).toContainText('Больше, чем')
  await page.locator('.choices a').first().click()
  await expect(page).toHaveURL('/menu')
})

test('Magic UI tracks menu scroll and fades gallery photos', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/menu')
  const line = page.locator('[data-magic-ui="scroll-progress"]')
  await expect(line).toBeAttached()
  const width = () =>
    line.evaluate((el) => el.getBoundingClientRect().width / innerWidth)
  await expect.poll(width).toBeLessThan(0.01)
  await page.evaluate(() =>
    window.scrollTo({
      top: (document.documentElement.scrollHeight - innerHeight) / 2,
      behavior: 'instant',
    }),
  )
  await expect.poll(width).toBeCloseTo(0.5, 1)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(line).toBeHidden()
  await page.locator('.toggle').click()
  await page.locator('header dialog nav a[href="/gallery"]').click()
  await expect(line).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.locator('.mosaic button').first().click()
  const image = page.locator('.viewer [data-magic-ui="blur-fade"]')
  await expect(image).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(image).toHaveAttribute('src', '/machine.webp')
  await expect(image).toHaveCSS('opacity', '1')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.keyboard.press('ArrowLeft')
  await expect(image).toHaveAttribute('src', '/room.webp')
  await expect(image).toHaveCSS('filter', 'none')
})

test('cinematic accents, drawer exit and one-shot product reveals', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const booking = page.locator('.hero [data-magic-ui="shimmer-button"]')
  await expect(booking).toHaveAttribute('href', '/reservations')
  await expect(
    page.locator('.hero [data-magic-ui="animated-shiny-text"]'),
  ).toBeVisible()
  await expect(page.locator('.verse-word').last()).toHaveCSS('filter', 'none')
  await page.locator('.toggle').click()
  await expect(page.locator('header dialog nav a').last()).toHaveCSS(
    'opacity',
    '1',
  )
  await page.keyboard.press('Escape')
  await expect(page.locator('header dialog')).toBeHidden()
  await expect(page.locator('.toggle')).toBeFocused()
  await booking.click()
  await expect(
    page.locator('form [data-magic-ui="shimmer-button"]'),
  ).toBeEnabled()
  await page.goto('/menu')
  const last = page.locator('article').last()
  await expect(page.locator('article')).toHaveCount(38)
  await last.scrollIntoViewIfNeeded()
  await expect
    .poll(() => last.evaluate((el) => el.getAnimations().length))
    .toBeGreaterThan(0)
  await expect
    .poll(() => last.evaluate((el) => el.getAnimations().length))
    .toBe(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('.filters button').last().click()
  await expect(page.locator('article')).toHaveCount(6)
  await expect(page.locator('article').first()).toHaveCSS('filter', 'none')
})
