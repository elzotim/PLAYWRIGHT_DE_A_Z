import {Locator, Page, test}  from '@playwright/test' ;
export  class PageAcueille {
    readonly page: Page;
    readonly buttonAjoutProduitAuPanier: Locator;
    readonly buttonSupprimeProduitPanier: Locator;
    readonly MonPanier: Locator;
    readonly titledelaPage : Locator;

    constructor(page: Page) {
        this.page = page;
        this.titledelaPage = page.getByText('Swag Labs')
        this.buttonAjoutProduitAuPanier = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.buttonSupprimeProduitPanier= page.locator('[data-test="remove-sauce-labs-backpack"]');  
        this.MonPanier = page.locator('[data-test="shopping-cart-link"]');
    }
    async AjoutPanier() {
        await this.buttonAjoutProduitAuPanier.click(); 
    }
    async voirPanier() {
        await this.MonPanier.click(); 
    }

    async SuprimPanier() {
        await this.buttonSupprimeProduitPanier.click(); 
    }
    
    
}