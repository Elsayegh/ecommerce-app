import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <header className="navbar">
            <div className="nav-logo">MyStore</div>
            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/departments">Departments</Link>
                <Link to="/cart">Cart</Link>
            </nav>
        </header>
    );
}

export default Navbar;