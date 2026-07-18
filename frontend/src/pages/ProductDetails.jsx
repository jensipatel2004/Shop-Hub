import "./ProductDetails.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Loader from "../components/Loader/Loader";

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {

    try {

      setLoading(true);

      const response = await api.get(
        `products/${id}/`
      );

      console.log("Product Response:", response.data);

      setProduct(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  const addToCart = async () => {

    try {

      await api.post("cart/add/", {
    product_id: product.id,
    quantity: 1,
});

      alert("Added to Cart");

    } catch (error) {

      console.log(error.response?.data);

    }

  };

  const addToWishlist = async () => {

    try {

      await api.post("wishlist/add/", {
    product_id: product.id,
});
      alert("Added to Wishlist");

    } catch (error) {

      console.log(error.response?.data);

    }

  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="details-container">

        <div className="image-section">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        <div className="info-section">

          <h1>{product.name}</h1>

          <h2>₹ {product.price}</h2>

          <p>{product.description}</p>

          <div className="btn-group">

            <button
              className="cart-btn"
              onClick={addToCart}
            >
              Add To Cart
            </button>

            <button
              className="wish-btn"
              onClick={addToWishlist}
            >
              Add To Wishlist
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );

}

export default ProductDetails;