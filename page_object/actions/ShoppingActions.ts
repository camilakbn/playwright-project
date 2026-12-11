import type { Page } from "@playwright/test";
import { ShoppingPage } from "../page/ShoppingPage";
import { expect } from "@playwright/test";

export class ShoppingActions extends ShoppingPage {
    constructor(page: Page) {
        super(page);
    }

    public async searchItem (item: string){
        await expect(this.searchBar).toBeVisible();
        await this.searchBar.fill(item);
        await expect(this.searchBar).toHaveValue(item);
        await expect(this.searchButton).toBeVisible();
        await this.searchButton.click();
        await expect(this.searchAdvanced).toBeVisible();
    }

    public async addItemToCart (){
        await expect(this.wantedItem).toBeVisible();
        await this.wantedItem.click();
        await expect(this.addToCart).toBeVisible();
        await this.addToCart.click();
    }

    public async estimateItemShipping () {
        //await expect(this.country).toBeVisible();
        await this.country.selectOption('United States');
        await expect(this.country).toHaveValue('1');
        await expect(this.state).toBeVisible();
        await this.state.selectOption('Alabama');
        await expect(this.state).toHaveValue('3');
        await expect(this.estimateShipping).toBeVisible();
        await this.estimateShipping.click();
    }

    public async updateItemQuantityAtCart (qty: string) {
        await expect(this.itemQuantity).toBeVisible();
        await this.itemQuantity.fill(qty);
        await expect(this.updateShoppingCart).toBeVisible();
        await this.updateShoppingCart.click();
        await expect(this.itemQuantity).toHaveValue(qty);
    }

    public async deleteItemFromShoppingCart () {
        const checkboxs = await this.removeCartItem.all();
        for (const checkbox of checkboxs) {
        await checkbox.check();
        }
        await expect(this.updateShoppingCart).toBeVisible();
        await this.updateShoppingCart.click();
        await expect(this.emptyShoppingCart).toBeVisible();
    }

    public async addItemToWishlist () {
        await expect(this.wishlistItem).toBeVisible();
        await this.wishlistItem.click();
        await expect(this.addToWishlistButton).toBeVisible();
        await this.addToWishlistButton.click();
        await expect(this.notificationWishlist).toBeVisible();
    }

    public async removeItemFromWishlist () {
        const checkboxes = await this.removeWishlistButton.all();
        for (const checkbox of checkboxes) {
        await checkbox.check();
        }
        await expect(this.updateWishlistButton).toBeVisible();
        await this.updateWishlistButton.click();
        await expect(this.wishlistEmptyMessage).toBeVisible();
    }
}