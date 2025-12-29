import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import products from "../products.json";
import "./ProductList.css";
import { useState, useEffect } from "react";

function ProductList() {
    const [searchTerm, setSearchTerm] = useState("");
    const categories = Array.from(new Set(products.map((p) => p.category)));
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 12;

    // FILTERING
    const filteredProducts = products.filter((product) => {
        const title = product.title.toLowerCase();
        const category = product.category.toLowerCase();
        const term = searchTerm.toLowerCase().trim();

        // Category filter
        if (selectedCategory && product.category !== selectedCategory) {
            return false;
        }

        // Search filter
        if (term && !title.includes(term) && !category.includes(term)) {
            return false;
        }

        return true;
    });

    // PAGINATION
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentPageProducts = filteredProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedCategory]);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, [currentPage])

    return (
        <div className="product-page">

            {/* LEFT SIDEBAR */}
            <aside className="sidebar">
                <h3>Filter by category</h3>
                <ul className="category-list">
                    {categories.map((cat) => (
                        <li
                            key={cat}
                            className={selectedCategory === cat ? "active" : ""}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </li>
                    ))}

                    <li
                        className={!selectedCategory ? "active" : ""}
                        onClick={() => setSelectedCategory(null)}
                    >
                        Clear filter
                    </li>
                </ul>
            </aside>

            {/* RIGHT SIDE CONTENT */}
            <div className="product-list-wrapper">

                {/* SEARCH BAR */}
                <div className="product-list-controls">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* PRODUCT GRID */}
                <div className="product-list">
                    {currentPageProducts.map((product) => (
                        <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            className="product-link"
                        >
                            <ProductCard
                                id={product.id}
                                title={product.title}
                                price={product.price}
                                image={product.image}
                            />
                        </Link>
                    ))}
                </div>

                {/* PAGINATION */}
                <div className="pagination">
                    <button disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}>
                        Previous
                    </button>
                    {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;

                        return (
                            <button key={page}
                                className={currentPage === page ? "active" : ""}
                                onClick={() => setCurrentPage(page)}>
                                {page}
                            </button>
                        );
                    })}
                    <button disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}>
                        Next
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ProductList;