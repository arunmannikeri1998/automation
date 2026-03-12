import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('button', { name: 'Submit' }).first().click();
  await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
  await page.getByRole('button', { name: 'Amazon Music' }).click();
  await page.getByRole('link', { name: 'Free Streaming Music' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.locator('[id="3"]').getByRole('link', { name: 'Play icon Sign-up link' }).click();
  const page1 = await page1Promise;
});

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('button', { name: 'Continue shopping' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('mobile');
  await page.getByRole('button', { name: 'mobile tv stand' }).click();
  await page.locator('#a-autoid-1-announce').click();
  await page.getByRole('link', { name: 'Add to List' }).click();
  await page.goto('https://www.amazon.com/PERLESMITH-Outdoor-Adjustable-Monitor-400x400mm/dp/B0BYSC5TG5/ref=sr_1_1_so_OFFICE_PRODUCTS?crid=38FH5XFD980SZ&dib=eyJ2IjoiMSJ9.AqtYtqLu7nTnhpyQu8Gr2oLqAi9snYIUN5cIaEKUk3kcmOckiC2LS0jYXj2J-ZhtaAfc34Q2g0epqb-nbq6sP3hZXHwBh-r-YuFJbhXfzAJx54gC9vkW5y3Z0plxwDquX6Q9wzpAqjvXy63g5670ewebo_J0cftlk-lg20P3qgxJfxjZAnNhhq1YNZaZeZdX4nfDdWTEiaB-IkZKqMkDhxpZST7GuqkNsIJIQtTNgfgMaiL5-NajefFitUH7pL4Cbt9pq1VoNPIA_73KrxtZ312TEUbEA1HB47J9XZ2hloU.pl8JzlPMleKNO9C0jGI5B7yZWin3_UbhMVgFzRX7M_w&dib_tag=se&keywords=mobile%2Btv%2Bstand&qid=1773291509&sprefix=mobile%2Caps%2C366&sr=8-1&th=1');
  await page.getByRole('button', { name: 'Open All Categories Menu' }).click();
  await page.getByRole('button', { name: 'Prime Video' }).click();
  await page.getByRole('link', { name: 'Prime Video Channels' }).click();
  await page.locator('.EPNGIB.nVatIs > .B6tZPI > .WGuJE4 > .hP3TFX > a').click();
});