// On importe les modules nécessaires depuis Playwright Test.
// - `test` est la fonction principale pour définir un test.
// - `chromium` permettrait de lancer un navigateur Chromium manuellement (non utilisé ici directement).
// - `expect` est utilisé pour faire des assertions (non utilisé dans ce test mais peut servir dans d'autres).
import {  chromium, expect } from '@playwright/test';
import {test } from "../../../MesFixtures/ConnectionProduiPanier"
import { log } from 'console';

//import { Connection } from '../../../LesObjet/Connection';
//import {PageAcueille}  from '../../../LesObjet/PageDaccueille';
//import {MonPanierConfirm}  from '../../../LesObjet/MonPanier';

test('Saisi usename et MDP et clique sur le bouton connecte et a', async ({ page,connection,PageAccueil,monPanier,commonUtils }) => {
////////////////////////////////////////////////////////////////////
    const url =  process.env.BASE_URL as string;//"https://www.saucedemo.com/";
    //const ConnectionObjet = new Connection(page);
    //const PageDaccueilleObjet = new PageAcueille(page);
    //const PanierConfirmer = new MonPanierConfirm(page);
    await connection.OuvrirPageConnection(url);
    const UserNameValeur = process.env.USER_NAME ??"";
    const MdpValeur = process.env.PASSWORD as string;
    await connection.Connexion(UserNameValeur, commonUtils.decryptData(MdpValeur));
    console.log(commonUtils.decryptData(MdpValeur));
    
    await expect(PageAccueil.titledelaPage).toHaveText("Swag Labs")
    await PageAccueil.AjoutPanier();
    await expect(PageAccueil.MonPanier).toHaveText("1");
    await expect(PageAccueil.buttonSupprimeProduitPanier).toBeVisible();
    await PageAccueil.voirPanier();
    await expect.soft(monPanier.localiseMonProduitPanier).toHaveText("Sauce Labs Backpack")
    await monPanier.voirMonProduitPanier();
    await connection.closeBrowser()
});
