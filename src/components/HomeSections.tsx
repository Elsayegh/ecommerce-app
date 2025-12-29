import productsData from "../products.json";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import "./HomeSections.css";

function HomeSections() {
    const categories = productsData
        .map(p => p.category)
        .filter((value, index, self) => self.indexOf(value) === index);

    return (
        <div className="home-sections">
            {categories.map((category) => {
                const CategoryProducts = productsData
                    .filter(p => p.category === category)
                    .slice(0, 4);

                const slug = category.toLowerCase().replace(" ", "-");

                return (
                    <section className="home-section" key={category}>
                        <div className="section-header">
                            <h2>{category} - Suggested for you</h2>
                            <Link to={`/products/${slug}`} className="browse-more">
                                Browse More {category}
                            </Link>
                        </div>

                        <div className="section-grid">
                            {CategoryProducts.map((product) => (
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
                    </section>
                );
            })}

        </div>
    );
}

export default HomeSections;