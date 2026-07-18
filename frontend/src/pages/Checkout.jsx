import "./Checkout.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import api from "../services/api";

function Checkout() {

  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {

      const response = await api.get("cart/");

      if (Array.isArray(response.data)) {
        setCartItems(response.data);
      }
      else if (Array.isArray(response.data.items)) {
        setCartItems(response.data.items);
      }
      else {
        setCartItems([]);
      }

    } catch (error) {
      console.log(error);
    }
  };

  const totalPrice = Array.isArray(cartItems)
    ? cartItems.reduce(
        (sum, item) =>
          sum + Number(item.product.price) * item.quantity,
        0
      )
    : 0;

  return (
    <>
      <Navbar />

      <div className="checkout-page">

        <h1 className="checkout-title">Checkout</h1>

        {
          cartItems.length === 0
          ?
          (
            <div className="empty-cart">
              No Items In Cart
            </div>
          )
          :
          (
            cartItems.map((item) => (

              <div
                className="checkout-card"
                key={item.id}
              >

                <img
                  src={`http://127.0.0.1:8000${item.image}`}
                  alt=""
                />

                <div className="checkout-info">

                  <h2>
                    {item.product_name}
                  </h2>

                  <h3>
                    Qty : {item.quantity}
                  </h3>

                  <h3>
                    ₹ {item.total_price}
                  </h3>

                </div>

              </div>

            ))
          )
        }

        <div className="total-box">
          Total : ₹ {totalPrice}
        </div>

        <button
          className="continue-btn"
          onClick={() => navigate("/payment")}
        >
          Continue To Payment
        </button>

      </div>

      <Footer />
    </>
  );
}

export default Checkout;