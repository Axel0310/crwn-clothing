import "./cart-icon.styles.scss";
import { ReactComponent as ShoppingIcon } from "../../assets/shopping-bag.svg";
import { useSelector } from "react-redux";
import { selectCartCount } from "../../store/cart/cart.selector";
import { toggleCartDropdown } from "../../store/cart/cart.actions";
import { useDispatch } from "react-redux";

const CartIcon = () => {
    const cartCount = useSelector(selectCartCount);
    const dispatch = useDispatch();

    const handleToggleCartDropdown = () => {
        dispatch(toggleCartDropdown());
    };

    return (
        <div onClick={handleToggleCartDropdown} className="cart-icon-container">
            <ShoppingIcon className="shopping-icon"/>
            <span className="item-count">{cartCount}</span>
        </div>
    );
};

export default CartIcon;