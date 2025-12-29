import { useParams } from "react-router-dom";
import products from "../products.json";
import { generateReviews } from "./utils/reviews";
import "./ProductDetails.css"
export default function ProductDetails() {
    const { id } = useParams();
    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        return <p>Product not found.</p>;
    }

    const reviews = generateReviews(4);

    const averageRating =
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    return (
        <div className="product-details">
            <div className="product-header">
                <img src={product.image} alt={product.title} />

                <div className="info">
                    <h1>{product.title}</h1>

                    <p className="price">${product.price.toFixed(2)}</p>
                    <p className="category">{product.category}</p>

                    <div className="rating">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <span
                                key={i}
                                className={i < Math.round(averageRating) ? "star filled" : "star"}
                            >
                                ★
                            </span>
                        ))}

                        <span className="rating-number">
                            {averageRating.toFixed(1)} / 5
                        </span>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <h2>Customer Reviews</h2>

            <div className="reviews">
                {reviews.map((review) => (
                    <div key={review.id} className="review">
                        <div className="review-header">
                            <strong>{review.name}</strong>
                            <span className="review-rating">
                                {Array.from({ length: review.rating }).map((_, i) => (
                                    <span key={i} className="star filled">
                                        ★
                                    </span>
                                ))}
                            </span>
                        </div>

                        <p className="comment">{review.comment}</p>
                        <p className="date">{review.date}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}