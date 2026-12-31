import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('renders professional history and keeps every local asset reachable', async ({
  page,
  request,
}, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('./')
  await expect(page).toHaveTitle('Sumit Gupta — Software Engineer')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('I build products.')
  await expect(page.getByRole('heading', { name: 'Software Development Engineer I' })).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Software Engineer Intern', exact: true }),
  ).toBeVisible()
  await expect(page.locator('.experience-date').first()).toContainText('Dec 2026 — Present')
  await expect(page.locator('.experience-date').last()).toContainText('Jul 2026 — Nov 2026')
  const resume = page.locator('.resume-link')
  const resumeResponse = await request.get((await resume.getAttribute('href'))!)
  expect(resumeResponse.ok()).toBeTruthy()
  expect(resumeResponse.headers()['content-type']).toContain('application/pdf')
  for (const image of await page.locator('img').all()) {
    const response = await request.get((await image.getAttribute('src'))!)
    expect(response.ok()).toBeTruthy()
    expect(response.headers()['content-type']).toMatch(/^image\//)
    await image.scrollIntoViewIfNeeded()
    await image.evaluate((element: HTMLImageElement) => element.decode())
  }
  await page.getByRole('heading', { name: 'Have a good problem?' }).scrollIntoViewIfNeeded()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.screenshot({
    path: testInfo.outputPath('portfolio.png'),
    fullPage: true,
    scale: 'css',
  })
  expect(errors).toEqual([])
})

test('system diagram explains each layer and supports keyboard selection', async ({ page }) => {
  await page.goto('./')
  const client = page.getByRole('button', { name: /Client React Native/ })
  await client.focus()
  await page.keyboard.press('Enter')
  await expect(client).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#system-description')).toContainText('The experience')
  await page.getByRole('button', { name: /Data & cloud/ }).click()
  await expect(page.locator('#system-description')).toContainText('PostgreSQL')
  await expect(client).toHaveAttribute('aria-pressed', 'false')
})

test('project categories and archive expose the complete project collection', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('.project-card')).toHaveCount(4)
  await page.getByText('More from the archive', { exact: false }).click()
  await expect(page.locator('.archive-row')).toHaveCount(3)
  await page.getByRole('button', { name: 'Experiments', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(2)
  await expect(page.getByRole('heading', { name: 'Wave', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Data & Python', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(1)
  await expect(
    page.getByRole('heading', { name: 'Structural Health Monitoring', exact: true }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Selected work', exact: true }).click()
  await expect(page.locator('.project-card')).toHaveCount(4)
  for (const link of await page.locator('a[target="_blank"]').all()) {
    expect(await link.getAttribute('rel')).toContain('noopener')
  }
})

test('email copy confirms success and mail links use the real address', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('./')
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click()
  await expect(
    page.getByRole('status').filter({ hasText: 'Email copied to clipboard.' }),
  ).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('cricsumit24@gmail.com')
  await expect(
    page.getByRole('link', { name: 'cricsumit24@gmail.com', exact: true }),
  ).toHaveAttribute('href', 'mailto:cricsumit24@gmail.com')
})

test('blocked clipboard gives an honest fallback', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('Clipboard blocked')) },
      configurable: true,
    })
  })
  await page.goto('./')
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Copy unavailable.' })).toBeVisible()
})

test('navigation and reduced motion work at every viewport', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
  if (testInfo.project.name === 'mobile') {
    const menu = page.getByRole('button', { name: 'Open menu' })
    await menu.click()
    await expect(
      page.getByRole('navigation').getByRole('link', { name: 'Work', exact: true }),
    ).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(menu).toBeFocused()
    await menu.click()
  }
  await page.getByRole('navigation').getByRole('link', { name: 'About', exact: true }).click()
  await expect(page).toHaveURL(/#about$/)
  await expect(page.getByRole('heading', { name: /Curious by default/ })).toBeInViewport()
  if (testInfo.project.name === 'mobile')
    await expect(page.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    'auto',
  )
})

test('dark is the first-visit default and theme selection survives reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#141a23')
  const toggle = page.getByRole('button', { name: 'Switch to light mode' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f8f9f6')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('theme switching works when browser storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new DOMException('Storage blocked', 'SecurityError')
      },
      configurable: true,
    })
  })
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  expect(errors).toEqual([])
})

for (const theme of ['dark', 'light'] as const) {
  test(`has no WCAG A or AA accessibility violations in ${theme} mode`, async ({ page }) => {
    await page.goto('./')
    if (theme === 'light') await page.getByRole('button', { name: 'Switch to light mode' }).click()
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(audit.violations).toEqual([])
  })
}
