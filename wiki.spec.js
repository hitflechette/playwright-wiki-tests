const { test, expect } = require('@playwright/test')

test('wiki', async ({ page }) => {
  await page.goto('https://ru.wikipedia.org/')
  // текст
  await expect(page.locator('body')).toContainText('Добро пожаловать в Википедию')
  await expect(page.locator('body')).toContainText('Избранная статья')

  // поиск
  let s = page.locator('input[name="search"]').first()
  await s.fill('Python')
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toContainText('Python')

  // переход
  await page.locator('a[title="Гвидо ван Россум"]').first().click()
  await expect(page.locator('h1')).toContainText('Россум')
})
