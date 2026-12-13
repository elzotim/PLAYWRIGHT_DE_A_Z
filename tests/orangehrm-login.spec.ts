// spec: OrangeHRM Login Scenarios

import { test, expect } from '@playwright/test';

const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';

test.describe('OrangeHRM Login', () => {
  test('Connexion valide et déconnexion', { tag: '@smoke' }, async ({ page }) => {
    await test.step('Ouvrir la page de connexion', async () => {
      await page.goto('https://opensource-demo.orangehrmlive.com/');
    });

    await test.step('Saisir les identifiants valides', async () => {
      await page.locator("input[name='username']").fill(VALID_USERNAME);
      await page.locator("input[name='password']").fill(VALID_PASSWORD);
      await page.locator("button[type='submit']").click();
    });

    await test.step('Vérifier le tableau de bord', async () => {
      await expect(page).toHaveURL(/dashboard\/index/);
    });

    await test.step('Se déconnecter', async () => {
      await page.locator('span.oxd-userdropdown-tab').click();
      await page.locator("a[href='/web/index.php/auth/logout']").click();
      await expect(page).toHaveURL(/auth\/login/);
    });
  });

  test('Identifiants invalides', async ({ page }) => {
    await test.step('Ouvrir la page de connexion', async () => {
      await page.goto('https://opensource-demo.orangehrmlive.com/');
    });

    await test.step('Saisir un utilisateur et un mot de passe invalides', async () => {
      await page.locator("input[name='username']").fill('FakeUser');
      await page.locator("input[name='password']").fill('wrongpass');
      await page.locator("button[type='submit']").click();
    });

    await test.step('Vérifier le message Invalid credentials', async () => {
      await expect(page.getByText('Invalid credentials')).toBeVisible();
    });
  });

  test('Champs obligatoires vides', async ({ page }) => {
    await test.step('Ouvrir la page de connexion', async () => {
      await page.goto('https://opensource-demo.orangehrmlive.com/');
    });

    await test.step('Soumettre le formulaire sans identifiants', async () => {
      await page.locator("input[name='username']").fill('');
      await page.locator("input[name='password']").fill('');
      await page.locator("button[type='submit']").click();
    });

    await test.step('Vérifier les messages Required', async () => {
      await expect(page.getByText('Required').nth(0)).toBeVisible();
      await expect(page.getByText('Required').nth(1)).toBeVisible();
    });
  });

  test('Mot de passe incorrect', async ({ page }) => {
    await test.step('Ouvrir la page de connexion', async () => {
      await page.goto('https://opensource-demo.orangehrmlive.com/');
    });

    await test.step('Saisir un utilisateur valide et un mauvais mot de passe', async () => {
      await page.locator("input[name='username']").fill(VALID_USERNAME);
      await page.locator("input[name='password']").fill('wrongpass');
      await page.locator("button[type='submit']").click();
    });

    await test.step('Vérifier le message Invalid credentials', async () => {
      await expect(page.getByText('Invalid credentials')).toBeVisible();
    });
  });
});
