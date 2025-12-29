import { useParams } from "react-router-dom";
import productsData from "../products.json";
import ProductCard from "./ProductCard";
import "./CategoryProduct.css";
function CategoryProduct() {
    const { category } = useParams();

    const formattedCategory = category
        ?.replace("-", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const filteredProducts = productsData.filter(
        (p) => p.category.toLowerCase() === formattedCategory?.toLowerCase()
    );

    return (
        <div className="category-products-page">
            <h2>{formattedCategory}</h2>

            {filteredProducts.length === 0 && (
                <p>No products found in this category.</p>
            )}

            <div className="category-products-grid">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id}
                        id={product.id}
                        title={product.title}
                        price={product.price}
                        image={product.image} />
                ))}
            </div>
        </div>
    );
}

export default CategoryProduct;