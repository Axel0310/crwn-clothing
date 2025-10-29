import { CART_ACTION_TYPE } from "../../reducers/cart-reducer/cart-reducer";
import { createAction } from "../../helpers/reducer.helper";
import { addToCart, removeFromCart, deleteFromCart } from "../../helpers/cart.helper";

export const setCartItems = (cartItems) => {
    return createAction(CART_ACTION_TYPE.SET_CART_ITEMS, cartItems);
}

export const toggleCartDropdown = () => {
  return createAction(CART_ACTION_TYPE.TOGGLE_CART_DROPDOWN)
}

export const addItemToCart = (cartItems, productToAdd) => {
    console.log("cartItems => ", cartItems)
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