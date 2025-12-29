import { useNavigate } from "react-router-dom";

function SuccessPage() {
    const navigate = useNavigate();

    return (
        <div style={{
            maxWidth: "600px",
            margin: "0 auto",
            padding: "20px"
        }}>
            <h2>Payement successful</h2>
            <p>Thank you for your purchase! your order has been placed.</p>
            <button onClick={() => navigate("/")}
                style={{
                    marginTop: "20px",
                    padding: "10px 16px",
                    fontSize: "16px",
                    borderRadius: "6px",
                    border: "none",
                    background: "#007bff",
                    color: "white",
                    cursor: "pointer"
                }}>
                Back to home
            </button>
        </div>
    );
}

export default SuccessPage;