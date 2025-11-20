import { getTotalNumberOfItems, getCartTotalPrice } from "../../helpers/cart.helper";
import { createSelector } from "reselect";

const selectCartReducer = state => state.cart;

export const selectCartItems = createSelector(
    [selectCartReducer],
    (cart) => cart.cartItems
);

export const selectIsCartDropdownDisplayed = createSelector(
    [selectCartReducer],
    (cart) => cart.isCartDropdownDisplayed
);

export const selectCartCount = createSelector(
    [selectCartReducer],
    (cart) => getTotalNumberOfItems(cart.cartItems)
);

export const selectCartTotalPrice = createSelector(
    [selectCartReducer],
    (cart) => getCartTotalPrice(cart.cartItems)
);