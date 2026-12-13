import { test, chromium, expect } from '@playwright/test';
import CommonUtils  from './common-utils'   ;
test('crypter et decrypté', async ({ page }) => {
////////////////////////////////////////////////////////////////////
   
    const CrypterObj = new CommonUtils()
    const mdp = process.env.PASSWORD ?? '';
    console.log(process.env.BASE_URL);
    console.log("Mon mode de passe : " ,mdp );
    console.log(CrypterObj.encryptData(mdp));
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('A');
    await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Username' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin');
    await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('textbox', { name: 'Password' }).press('Enter');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'Share Photos' }).click();
    await page.locator('div').filter({ hasText: /^Add Photos$/ }).nth(3).click();
   await page.pause()
});

