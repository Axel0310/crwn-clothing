import { CART_ACTION_TYPES } from "./cart.types";

const CART_INITIAL_STATE = {
    isCartDropdownDisplayed: false,
    cartItems: [],
}

export const cartReducer = (state = CART_INITIAL_STATE, action) => {
    const {type, payload} = action;
    switch(type) {
        case CART_ACTION_TYPES.SET_CART_ITEMS:
            return {...state,  cartItems: payload}
        case CART_ACTION_TYPES.TOGGLE_CART_DROPDOWN:
            return {...state, isCartDropdownDisplayed: !state.isCartDropdownDisplayed}
        default:
            return state;
    }
}