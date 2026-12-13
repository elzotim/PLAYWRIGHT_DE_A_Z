import {Locator, Page, test}  from '@playwright/test' ;
export class MonPanierConfirm {

    readonly page: Page;
    readonly localiseMonProduitPanier: Locator;
    

    // Le constructeur prend un objet `page` (fourni automatiquement par Playwright dans le test).
    // Il initialise les locators en ciblant les éléments HTML grâce à leurs IDs.
    constructor(page: Page) {
        this.page = page;

        // Localisateur pour le champ de mon produit dans le panier 
        this.localiseMonProduitPanier = page.locator('[data-test="item-4-title-link"]');

    }
    async voirMonProduitPanier() {
        await this.localiseMonProduitPanier.click(); 
    }
}