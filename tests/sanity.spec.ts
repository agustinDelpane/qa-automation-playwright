import { test, expect } from '@playwright/test';

test('verificar que la pagina de inicio carga correctamente', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Swag Labs');
  const loginButton = page.getByRole('button', { name: 'Login' });
  await expect(loginButton).toBeVisible();
});