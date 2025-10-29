import "./product-card.styles.scss";
import Button from "../button/button.component";
import { addItemToCart } from "../../store/cart/cart.actions";
import { useSelector } from "react-redux";
import { selectCartItems } from "../../store/cart/cart.selector";
import { useDispatch } from "react-redux";

const ProductCard = ({product}) => {
    const {name, price, imageUrl} = product;
    const cartItems = useSelector(selectCartItems)
    const dispatch = useDispatch();

    const addProductToCart = () => {
        dispatch(addItemToCart(cartItems, product))
    }
    return (
        <div className="product-card-container">
            <img src={imageUrl} alt={`${name}`}/>
            <div className="footer">
                <span className="name">{name}</span>
                <span>{price}€</span>
            </div>
            <Button onClick={addProductToCart} buttonType="inverted">Add to cart</Button>
        </div>
    )
};

export default ProductCard;