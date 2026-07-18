
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Loader from "../components/Loader/Loader";

import api from "../services/api";

import "./Cart.css";

function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
  fetchCart();
}, []);

  const fetchCart = async () => {

    try {

      setLoading(true);

      const response = await api.get("cart/");

      if (Array.isArray(response.data)) {

        setCartItems(response.data);

      }
      else if (Array.isArray(response.data.cart_items)) {

        setCartItems(response.data.cart_items);

      }
      else if (Array.isArray(response.data.items)) {

        setCartItems(response.data.items);

      }
      else {

        setCartItems([]);

      }

    } catch (error) {

      console.log(error);

      setCartItems([]);

    } finally {

      setLoading(false);

    }

  };

  const updateQuantity = async (id, quantity) => {

    try {

      await api.put(
        `cart/update/${id}/`,
        {
          quantity: Number(quantity)
        }
      );

      fetchCart();

    } catch (error) {

      console.log(error);

    }

  };

  const deleteItem = async (id) => {

    try {

      await api.delete(
        `cart/delete/${id}/`
      );

      fetchCart();

    } catch (error) {

      console.log(error);

    }

  };

  const totalPrice = Array.isArray(cartItems)
    ? cartItems.reduce(
        (total, item) =>
          total +
          (item.product?.price || 0) *
          item.quantity,
        0
      )
    : 0;

  if (loading) {

    return <Loader />;

  }

  return (
    <>
      <Navbar />

      <div className="cart-page">

        <div className="cart-items">

          {
            cartItems.length === 0
            ?
            (
              <div className="empty-cart">

                <h2>
                  Your cart is empty
                </h2>

              </div>
            )
            :
            (
              cartItems.map((item) => (

                <div
                  className="cart-card"
                  key={item.id}
                >

                  <img
                    src={
                      item.product?.image
                        ?
                        (
                          item.product.image.startsWith("http")
                            ? item.product.image
                            : `http://127.0.0.1:8000${item.product.image}`
                        )
                        :
                        "/no-image.png"
                    }
                    alt={item.product?.name}
                  />

                  <div className="cart-info">

                    <h2>
                      {item.product?.name}
                    </h2>

                    <h3>
                      ₹ {item.product?.price}
                    </h3>

                    <div className="quantity-box">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <div className="button-group">

                      <button
                        className="buy-btn"
                        onClick={() => {

  if (!localStorage.getItem("access")) {

    localStorage.setItem(
      "redirect",
      "/checkout"
    );

    navigate("/login");

    return;
  }

  navigate("/checkout");

}}
                      >
                        Buy Now
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteItem(item.id)
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              ))
            )
          }

        </div>

        <div className="cart-summary">

          <h2>
            Cart Summary
          </h2>

          <h1>
            ₹ {totalPrice}
          </h1>

          <button
            className="checkout-btn"
            onClick={() => {

  if (!localStorage.getItem("access")) {

    localStorage.setItem(
      "redirect",
      "/checkout"
    );

    navigate("/login");

    return;
  }

  navigate("/checkout");

}}
          >
            Proceed To Checkout
          </button>

        </div>

      </div>

      <Footer />
    </>
  );

}

export default Cart;

