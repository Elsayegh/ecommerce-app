import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList";
import Navbar from "./components/Navbar";
import CartPage from "./components/CartPage";
import PaymentPage from "./components/PaymentPage";
import SuccessPage from "./components/SuccessPage";
import Departments from "./components/Departments";
import CategoryProduct from "./components/CategoryProducts";
import HomeSections from "./components/HomeSections";
import ProductDetails from "./components/ProductDetails";

function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                background: "#f0f4f8",
                minHeight: "100vh",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    width: "100%",
                    padding: "20px",
                }}
            >
                <div
                    style={{
                        background: "white",
                        borderRadius: "12px",
                        padding: "40px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <Router>
            <Routes>

                <Route
                    path="/"
                    element={
                        <Layout key="home">
                            <Navbar />
                            <HomeSections />
                        </Layout>
                    }
                />

                <Route
                    path="/products"
                    element={
                        <Layout key="products">
                            <Navbar />
                            <ProductList />
                        </Layout>
                    }
                />

                <Route
                    path="/departments"
                    element={
                        <Layout key="departments">
                            <Navbar />
                            <Departments />
                        </Layout>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <Layout key="cart">
                            <Navbar />
                            <CartPage />
                        </Layout>
                    }
                />

                <Route
                    path="/payment"
                    element={
                        <Layout key="payment">
                            <Navbar />
                            <PaymentPage />
                        </Layout>
                    }
                />

                <Route
                    path="/success"
                    element={
                        <Layout key="success">
                            <SuccessPage />
                        </Layout>
                    }
                />

                <Route
                    path="/products/:category"
                    element={
                        <Layout key="category">
                            <Navbar />
                            <CategoryProduct />
                        </Layout>
                    }
                />

                <Route
                    path="/product/:id"
                    element={
                        <Layout key="product-details">
                            <Navbar />
                            <ProductDetails />
                        </Layout>
                    }
                />

            </Routes>
        </Router>
    );
}

export default App;