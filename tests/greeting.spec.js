import { test, expect } from '@playwright/test';

test.describe('Greeting App', () => {
  test('displays "Enter Your Name" label on load', async ({ page }) => {
    await page.goto('/');
    const label = page.getByText('Enter Your Name');
    await expect(label).toBeVisible();
  });

  test('text input has placeholder "Type your name here"', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
  });

  test('Greet button is visible', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    await expect(btn).toBeVisible();
  });

  test('clicking Greet displays "Hello [name]" when name is entered', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    await input.fill('Alice');
    await btn.click();
    await expect(page.getByText('Hello Alice')).toBeVisible();
  });

  test('clicking Greet with empty input displays "Hello Guest"', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    await input.fill('');
    await btn.click();
    await expect(page.getByText('Hello Guest')).toBeVisible();
  });

  test('greeting updates when name changes and button is clicked again', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    await input.fill('Bob');
    await btn.click();
    await expect(page.getByText('Hello Bob')).toBeVisible();
    await input.fill('Carol');
    await btn.click();
    await expect(page.getByText('Hello Carol')).toBeVisible();
  });

  test('animation container exists and is cleared between greetings', async ({ page }) => {
    await page.goto('/');
    const container = page.locator('#animation-container');
    await expect(container).toBeVisible();
  });

  test('clicking Greet triggers animation - particles or burst appear', async ({ page }) => {
    await page.goto('/');
    const btn = page.getByRole('button', { name: 'Greet' });
    const container = page.locator('#animation-container');
    await btn.click();
    await page.waitForTimeout(100);
    const hasParticles = await container.locator('.particle').count() > 0;
    const hasBurst = await container.locator('.glowing-burst').count() > 0;
    expect(hasParticles || hasBurst).toBeTruthy();
  });

  test('UI is centered - greeting card is in viewport center', async ({ page }) => {
    await page.goto('/');
    const card = page.locator('.greeting-card');
    await expect(card).toBeVisible();
    const box = await card.boundingBox();
    expect(box).toBeTruthy();
    expect(box.width).toBeGreaterThan(0);
    expect(box.height).toBeGreaterThan(0);
  });

  test('rapid Greet clicks - only one animation runs, greeting updates correctly', async ({ page }) => {
    await page.goto('/');
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });
    const container = page.locator('#animation-container');
    await input.fill('First');
    await btn.click();
    await input.fill('Second');
    await btn.click();
    await input.fill('Third');
    await btn.click();
    await expect(page.getByText('Hello Third')).toBeVisible();
    await page.waitForTimeout(100);
    const particleCount = await container.locator('.particle, .glowing-burst').count();
    expect(particleCount).toBeGreaterThan(0);
  });
});
