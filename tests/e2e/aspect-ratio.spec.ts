import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('aspect-ratio：比例容器与媒体填充', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const boxes = page.locator('.u-aspect-ratio');
  await expect(boxes).toHaveCount(2);

  for (let index = 0; index < 2; index += 1) {
    const { width, height } = await boxes
      .nth(index)
      .evaluate((element) => element.getBoundingClientRect());
    expect(Math.abs(width / height - 16 / 9)).toBeLessThan(0.02);
  }

  const media = boxes.nth(1);
  await expect(media).toHaveClass(/has-media-fit/);
  const image = media.locator('img');
  await expect(image).toHaveAttribute('alt', '蓝绿渐变示例');
  await expect(image).toHaveCSS('object-fit', 'cover');
  const imageBox = await image.evaluate((element) => element.getBoundingClientRect());
  const mediaBox = await media.evaluate((element) => element.getBoundingClientRect());
  expect(Math.abs(imageBox.width - mediaBox.width)).toBeLessThan(1);
  expect(Math.abs(imageBox.height - mediaBox.height)).toBeLessThan(1);

  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
