import { test } from "../page_object/fixtures/Fixtures";
import { getEnv } from "../page_object/utils/Env";

test.describe('Wishlist with login', async () => {

    /*test.afterEach('Remove all itens from wishlist', async ({shoppingActions }) => {
    await shoppingActions.removeItemFromWishlist();
    })*/

    test('Add an item to wishlist', async ({ loginActions, elementsActions, shoppingActions }) => {
        await elementsActions.clickOnLoginLink();
        await loginActions.insertEmail(getEnv('USER_EMAIL'));
        await loginActions.insertPassword(getEnv('USER_PASSWORD'));
        await loginActions.clickOnLoginButton();
        await shoppingActions.searchItem('book');
        await shoppingActions.addItemToWishlist();
        await elementsActions.clickOnWishlist();
    })
})