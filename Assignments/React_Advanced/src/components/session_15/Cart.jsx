import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "./cartSlice";

function Cart() {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Your Cart</h2>
            <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
            <ul>
                {cartItems.map((item) => (
                    <li key={item.id}>
                        {item.name} - Qty: {item.quantity}
                        <button
                            onClick={() => dispatch(removeFromCart(item.id))}
                        >
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Cart;
