import { CART_ACTION_TYPES } from "./cart.types";
import { createAction } from "../../helpers/reducer.helper";
import { addToCart, removeFromCart, deleteFromCart } from "../../helpers/cart.helper";

export const setCartItems = (cartItems) => {
    return createAction(CART_ACTION_TYPES.SET_CART_ITEMS, cartItems);
}

export const toggleCartDropdown = () => {
  return createAction(CART_ACTION_TYPES.TOGGLE_CART_DROPDOWN)
}

export const addItemToCart = (cartItems, productToAdd) => {
    const updatedCartItems = addToCart(cartItems, productToAdd);
    return setCartItems(updatedCartItems);
  };

export const removeItemFromCart = (cartItems, productId) => {
    const updatedCartItems = removeFromCart(cartItems, productId);
    return setCartItems(updatedCartItems);
  };

export const deleteItemFromCart = (cartItems, productId) => {
    const updatedCartItems = deleteFromCart(cartItems, productId);
    return setCartItems(updatedCartItems);
  };