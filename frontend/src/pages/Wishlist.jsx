
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Loader from "../components/Loader/Loader";

import api from "../services/api";

import "./Wishlist.css";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
  fetchWishlist();
}, []);

  const fetchWishlist = async () => {

    try {

      setLoading(true);

      const response = await api.get(
        "wishlist/"
      );

      setWishlist(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  const removeItem = async (id) => {

    try {

      await api.delete(
        `wishlist/delete/${id}/`
      );

      fetchWishlist();

    } catch (error) {

      console.log(error);

    }

  };

  const buyNow = async (productId) => {

  if (!localStorage.getItem("access")) {

    localStorage.setItem(
      "redirect",
      "/checkout"
    );

    navigate("/login");

    return;
  }

  try {

    await api.post(
      "cart/add/",
      {
        product_id: productId,
        quantity: 1
      }
    );

    navigate("/checkout");

  }
  catch (error) {

    console.log(error);

  }

};

  if (loading) {

    return <Loader />;

  }

  return (
    <>

      <Navbar />

      <div className="wishlist-page">

        <h1>
          My Wishlist
        </h1>

        {
          wishlist.length === 0
          ?
          (
            <div className="empty-wishlist">

              Wishlist is empty

            </div>
          )
          :
          (
            wishlist.map(item => (

              <div
                className="wishlist-card"
                key={item.id}
              >

                <img
                  src={`http://127.0.0.1:8000${item.product.image}`}
                  alt={item.product.name}
                />

                <div className="wishlist-info">

                  <h2>
                    {item.product.name}
                  </h2>

                  <h3>
                    ₹ {item.product.price}
                  </h3>

                  <div className="wishlist-buttons">

                    <button
                      className="buy-btn"
                      onClick={() =>
                        buyNow(item.product.id)
                      }
                    >
                      Buy Now
                    </button>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeItem(item.id)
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

      <Footer />

    </>
  );

}

export default Wishlist;

