import { useCart } from "../context/CartContext";
import "./ProductCard.css";

interface ProductCardProps {
    title: string;
    price: number;
    image: string;
    id: number;
}


function ProductCard({ id, title, price, image }: ProductCardProps) {
    const { cart, addToCart } = useCart();
    console.log("ProductCard context:", cart);

    return (
        <div className="product-card">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p className="price">${price}</p>
            <button onClick={
                () => addToCart({ id, title, price, image })
            }>Add to Cart</button>
        </div>
    );
}

export default ProductCard;