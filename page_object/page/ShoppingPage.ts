import type { Locator, Page } from "@playwright/test";
import { GeneralElements } from "./GeneralElements";

export class ShoppingPage extends GeneralElements {
    protected searchBar: Locator;
    protected searchButton: Locator;
    protected searchAdvanced: Locator;
    protected wantedItem: Locator;
    protected addToCart: Locator;
    protected country: Locator;
    protected state: Locator;
    protected estimateShipping: Locator;
    protected wishlistItem: Locator;
    protected addToWishlistButton: Locator;
    protected notificationWishlist: Locator;
    protected itemQuantity: Locator;
    protected updateShoppingCart: Locator;
    protected emptyShoppingCart: Locator;
    protected removeWishlistButton: Locator;
    protected updateWishlistButton: Locator;
    protected wishlistEmptyMessage: Locator;
    protected removeCartItem: Locator;


    constructor(page: Page) {
        super(page);

        this.searchButton = page.locator('.search-box-button');
        this.searchBar = page.locator('.search-box-text');
        this.searchAdvanced = page.locator('input#As[type="checkbox"]');
        this.wantedItem = page.locator('[class="product-title"] a[href*="cheap"]');
        this.addToCart = page.locator('.add-to-cart [value="Add to cart"]');
        this.country = page.locator('#CountryId[name="CountryId"]');//consertar esse localizador
        this.state = page.locator('.state-input');
        this.estimateShipping = page.locator('input[name="estimateshipping"]');
        this.wishlistItem = page.locator('[class="product-title"] a[href="/health"]');
        this.addToWishlistButton = page.locator('[type="button"][value="Add to wishlist"]');
        this.notificationWishlist = page.locator('#bar-notification p.content');
        this.itemQuantity = page.locator('.qty [type="text"]');
        this.updateShoppingCart = page.locator('[type="submit"][name="updatecart"]');
        this.emptyShoppingCart = page.locator('.order-summary-content');
        this.removeWishlistButton = page.locator('[type="checkbox"][name="removefromcart"]');
        this.updateWishlistButton = page.locator('[name="updatecart"][type="submit"]');
        this.wishlistEmptyMessage = page.locator('[class="wishlist-content"]');
        this.removeCartItem = page.locator('[type="checkbox"][name="removefromcart"]');
    }
}