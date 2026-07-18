import "./ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="products-grid">
    <div className="product-card">

      <img
  src={
    product.image
      ? product.image.startsWith("http")
        ? product.image
        : `http://127.0.0.1:8000${product.image}`
      : ""
  }
  alt={product.name}
/>

      <h3>{product.name}</h3>

      <p>₹ {product.price}</p>

      <Link to={`/product/${product.id}`}>
        <button>View Details</button>
      </Link>

    </div>
    </div>
  );
}

export default ProductCard;