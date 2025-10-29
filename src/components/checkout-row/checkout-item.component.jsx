import "./checkout-item.styles.scss";
import { useSelector } from "react-redux";
import { selectCartItems } from "../../store/cart/cart.selector";
import { addItemToCart, removeItemFromCart, deleteItemFromCart } from "../../store/cart/cart.actions";
import { useDispatch } from "react-redux";

const CheckoutItem = ({ item }) => {
  const { id, imageUrl, name, quantity, price } = item;
  const cartItems = useSelector(selectCartItems);
  const dispatch = useDispatch();

  const handleIncreaseItem = () => dispatch(addItemToCart(cartItems, item));
  const handleDecreaseItem = () => dispatch(removeItemFromCart(cartItems, id));
  const handleDeleteItem = () => dispatch(deleteItemFromCart(cartItems, id));

  return (
    <div className="checkout-item-container">
      <div className="image-container">
        <img src={imageUrl} alt={`${name}`} />
      </div>
      <span className="name">{name}</span>
      <span className="quantity">
        <div className="arrow" onClick={handleDecreaseItem}>
          &#10094;
        </div>
        <span>{quantity}</span>
        <div className="arrow" onClick={handleIncreaseItem}>
          &#10095;
        </div>
      </span>
      <span className="price">{price}€</span>
      <div className="remove-button" onClick={handleDeleteItem}>&#10005;</div>
    </div>
  );
};

export default CheckoutItem;
