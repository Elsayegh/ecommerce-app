import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./PaymentPage.css"
function PaymentPage() {

    const { cart, clearCart } = useCart();
    const navigate = useNavigate();

    const [nameOnCard, setNameOnCard] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [billingAddress, setBillingAddress] = useState("");
    const [error, setError] = useState("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!nameOnCard.trim() ||
            !cardNumber.trim() ||
            !expiry.trim() ||
            !cvv.trim() ||
            !billingAddress.trim()) {
            setError("Please fill in all payment details");
            return;
        }

        setError("");
        clearCart();
        navigate("/success");

    };

    if (cart.length === 0) {
        return (
            <div className="payment-page">
                <h2>Payment Details</h2>
                <p>Your cart is empty.</p>
            </div>
        );
    }

    return (
        <div className="payment-page">
            <h2>Payment Details</h2>

            <div className="payment-layout">
                { }
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    <ul>
                        {cart.map((item) =>
                        (
                            <li key={item.id}>
                                <div className="order-item-title">
                                    {item.title} (x{item.quantity})
                                </div>
                                <div className="order-item-total">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </li>
                        )
                        )}
                    </ul>
                    <div className="order-summary-total">
                        <span>Order total: </span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
                { }

                <form className="payment-form" onSubmit={handleSubmit}>
                    <h3>Card Information</h3>
                    {error && <div className="payment-error">
                        {error}
                    </div>}
                    <label>Name on Card
                        <input type="text" value={nameOnCard}
                            onChange={(e) => setNameOnCard(e.target.value)} />
                    </label>
                    <label>Card number
                        <input type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="1234 5678 9012 3456" />
                    </label>
                    <div className="payment-row">
                        <label>Expiry (MM/YY)
                            <input type="text"
                                value={expiry}
                                onChange={(e) => setExpiry(e.target.value)}
                                placeholder="12/17" />
                        </label>
                        <label>CVV
                            <input type="password"
                                value={cvv}
                                onChange={(e) => setCvv(e.target.value)}
                                placeholder="123" />
                        </label>
                    </div>
                    <label>Billing address
                        <textarea value={billingAddress}
                            onChange={(e) => setBillingAddress(e.target.value)} />
                    </label>
                    <button type="submit" className="confirm-payment-button">
                        Confirm Payment
                    </button>
                </form>
            </div>
        </div>
    );
}

export default PaymentPage;