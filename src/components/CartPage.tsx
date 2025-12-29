import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";

function CartPage() {
    const { cart, updateQuantity, removeFromCart } = useCart();
    const navigate = useNavigate();
    console.log("CartPage context:", cart);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return (
        <div className="cart-page">
            <h2>Your Cart</h2>
            {cart.length === 0 && <p>Your cart is empty.</p>}

            {cart.map((item) => (
                <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} />
                    <div className="cart-info">
                        <h3>{item.title}</h3>
                        <p>Price: ${item.price}</p>
                        <label>
                            Quantity: {" "}
                            <select value={item.quantity}
                                onChange={(e) =>
                                    updateQuantity(item.id,
                                        Number(e.target.value)
                                    )
                                }>
                                {Array.from({ length: 10 }, (_, i) => i + 1).map(
                                    (qty) => (
                                        <option key={qty} value={qty}>
                                            {qty}
                                        </option>
                                    )
                                )}
                            </select>
                        </label>

                        <p>Total: {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    {
                        <button
                            className="delete-button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.title} from cart`}
                        >
                            🗑
                        </button>
                    }
                </div>
            ))}

            {cart.length > 0 && (
                <>
                    <div className="cart-total">
                        <h3>Order Total: ${total.toFixed(2)}</h3>
                    </div>

                    <div className="pay-now-container">
                        <button
                            className="pay-now-button"
                            onClick={() => navigate("/payment")}
                        >
                            Pay Now
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default CartPage;