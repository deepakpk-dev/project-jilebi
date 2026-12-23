import { test, expect } from '@playwright/test'

test.describe('Homepage usability', () => {
  for (const locale of ['de', 'en']) {
    test(`${locale}: hero actions fit a short desktop viewport`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 580 })
      await page.goto(`/${locale}`)
      for (const action of await page.locator('.hero-actions a').all()) {
        const box = await action.boundingBox()
        expect(box).not.toBeNull()
        expect(box!.y).toBeGreaterThan(0)
        expect(box!.y + box!.height).toBeLessThanOrEqual(580)
      }
    })
  }

  for (const width of [900, 1280]) {
    test(`${width}px: booking choices stay readable and expose the selected table`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.route('**/api/availability*', (route) => route.fulfill({
        json: { slots: [{ id: 'evening', start_time: '18:00:00', end_time: '20:00:00', max_capacity: 20, booked: 0, available: true }] },
      }))
      await page.goto('/en')
      const slot = page.getByRole('button', { name: /18:00.*20:00/ })
      await slot.click()
      const summary = page.locator('.booking-summary')
      const summaryBox = await summary.boundingBox()
      expect(summaryBox!.width).toBeGreaterThan(100)
      expect(summaryBox!.height).toBeGreaterThan(30)
      await expect(summary).toContainText('Arrive at 18:00')
      for (const control of [slot, page.locator('.booking-next'), page.locator('.rdp-button_next'), page.locator('.rdp-day_button:not(:disabled)').first()]) {
        expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(44)
      }
      for (const guidance of [page.locator('.booking-policy'), page.locator('.booking-sitting-guidance')]) {
        expect(await guidance.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(12)
      }
      const contentBox = await page.locator('.booking-table-grid').boundingBox()
      const actionBox = await page.locator('.booking-action-bar').boundingBox()
      expect(actionBox!.y).toBeGreaterThanOrEqual(contentBox!.y + contentBox!.height)
    })
  }

})
