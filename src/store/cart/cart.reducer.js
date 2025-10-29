import { CART_ACTION_TYPE } from "../../reducers/cart-reducer/cart-reducer"

const INITIAL_CART_STATE = {
    isCartDropdownDisplayed: false,
    cartItems: [],
}

export const cartReducer = (state = INITIAL_CART_STATE, action) => {
    const {type, payload} = action;
    switch(type) {
        case CART_ACTION_TYPE.SET_CART_ITEMS:
            return {...state,  cartItems: payload}
        case CART_ACTION_TYPE.TOGGLE_CART_DROPDOWN:
            return {...state, isCartDropdownDisplayed: !state.isCartDropdownDisplayed}
        default:
            return state;
    }
}