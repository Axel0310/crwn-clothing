import { getTotalNumberOfItems, getCartTotalPrice } from "../../helpers/cart.helper";

export const selectCartItems = (state) => {
    return state.cart.cartItems;
}

export const selectIsCartDropdownDisplayed = (state) => {
    return state.cart.isCartDropdownDisplayed;
}

export const selectCartCount = (state) => {
    return getTotalNumberOfItems(state.cart.cartItems);
}

export const selectCartTotalPrice = (state) => {
    return getCartTotalPrice(state.cart.cartItems);
}