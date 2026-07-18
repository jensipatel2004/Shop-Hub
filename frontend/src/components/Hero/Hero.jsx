import "./Hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="hero-content">

        <h1>Best Products at Best Prices</h1>

        <p>
          Discover amazing products with fast delivery.
        </p>

        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>

      </div>
    </div>
  );
}

export default Hero;