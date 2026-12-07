import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('verificar que la pagina carga correctamente los campos username, password y boton login', async ({ page }) => {
  const usernameField = page.getByLabel('Username');
  const passwordField = page.getByLabel('Password');
  const loginButton = page.getByRole('button', { name: 'Login' });

  await expect(usernameField).toBeVisible();
  await expect(passwordField).toBeVisible();
  await expect(loginButton).toBeVisible();
});

test('verificar que el login funciona correctamente con credenciales validas', async ({ page }) => {
  const usernameField = page.getByLabel('Username');
  const passwordField = page.getByLabel('Password');
  const loginButton = page.getByRole('button', { name: 'Login' });

  await usernameField.fill('standard_user');
  await passwordField.fill('secret_sauce');
  await loginButton.click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
});

test('validacion negativa de login con credenciales incorrectas', async ({ page }) => {
  const usernameField = page.getByLabel('Username');
  const passwordField = page.getByLabel('Password');
  const loginButton = page.getByRole('button', { name: 'Login' });

  await usernameField.fill('coder_user');
  await passwordField.fill('coder_pass');
  await loginButton.click();

  await expect(page.getByText(/Epic sadface/)).toBeVisible();
});
