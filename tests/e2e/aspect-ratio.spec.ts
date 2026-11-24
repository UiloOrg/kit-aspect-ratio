import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('aspect-ratio：容器按 16:9 计算高度', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const box = page.locator('.u-aspect-ratio');
  await expect(box).toBeVisible();
  const { width, height } = await box.evaluate((element) => element.getBoundingClientRect());
  expect(Math.abs(width / height - 16 / 9)).toBeLessThan(0.02);
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
