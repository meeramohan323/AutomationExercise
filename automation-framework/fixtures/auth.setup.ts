import { test as setup, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';
dotenv.config();

const authFile = path.join(__dirname, '.auth/user.json');

setup('authenticate', async ({ page }) => {
  const authDir = path.dirname(authFile);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }
  await page.goto('/login');
  await expect(page.locator('h2:has-text("Login to your account")')).toBeVisible();
  await page.locator('[data-qa="login-email"]').fill(process.env.USER_EMAIL!);
  await page.locator('[data-qa="login-password"]').fill(process.env.USER_PASSWORD!);
  await page.locator('[data-qa="login-button"]').click();
  await expect(page.locator('a[href="/logout"]')).toBeVisible({ timeout: 15000 });
  console.log('Auth state saved for:', process.env.USER_EMAIL);
  await page.context().storageState({ path: authFile });
});
