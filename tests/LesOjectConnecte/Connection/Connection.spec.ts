// On importe les modules nécessaires depuis Playwright Test.
// - `test` est la fonction principale pour définir un test.
// - `chromium` permettrait de lancer un navigateur Chromium manuellement (non utilisé ici directement).
// - `expect` est utilisé pour faire des assertions (non utilisé dans ce test mais peut servir dans d'autres).
import { chromium, expect } from '@playwright/test';
import {test} from  '../../../MesFixtures/ConnectionProduiPanier'
test('Saisi usename et MDP et clique sur le bouton connecte ', async ({ page , connection }) => {

    // Déclaration de l'URL du site à tester : ici c’est la page de login de l’application Saucedemo.
    const url1 = process.env.BASE_URL as string;
    const url = "https://www.saucedemo.com/";
    // Appel de la méthode `OuvrirPageConnection` de l’objet `ConnectionObjet`, en lui passant l'URL.
    // Cette méthode est probablement une abstraction pour faire `page.goto(url)` à l'intérieur de la classe.
    await connection.OuvrirPageConnection(url1);
    // Appel de la méthode `Connexion` avec les identifiants utilisateur (`standard_user` et `secret_sauce`).
    // Cette méthode est censée remplir les champs "username" et "password", puis cliquer sur le bouton de connexion.
    await connection.Connexion("standard_user", "secret_sauce");
    console.log("testOK");
    
    await connection.closeBrowser() 

});
