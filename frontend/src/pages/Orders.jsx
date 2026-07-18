
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Loader from "../components/Loader/Loader";
import api from "../services/api";

import "./Orders.css";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {

    try {

      setLoading(true);

      const response = await api.get("orders/");

      setOrders(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return <Loader />;

  }

  return (
    <>
      <Navbar />

      <div className="orders-page">

        <h1 className="orders-title">
          My Orders
        </h1>

        {
          orders.length === 0
          ?
          (
            <div className="empty-orders">

              No Orders Found

            </div>
          )
          :
          (
            orders.map((order) => (

              <div
                className="order-card"
                key={order.id}
              >

                <div className="order-header">

                  <div>

                    <h2>
                      Order #{order.id}
                    </h2>

                    <p>
                      Payment Method :
                      {" "}
                      <span>
                        {order.payment_method}
                      </span>
                    </p>

                    <p>
                      Status :
                      {" "}
                      <span className="status">
                        {order.status}
                      </span>
                    </p>

                  </div>

                  <h2>
                    ₹ {order.total_amount}
                  </h2>

                </div>

                <div className="items-container">

                  {
                    order.items.map((item) => (

                      <div
                        className="item-card"
                        key={item.id}
                      >

                        <img
                          src={`http://127.0.0.1:8000${item.product_image}`}
                          alt=""
                        />

                        <div>

                          <h3>
                            {item.product_name}
                          </h3>

                          <p>
                            Quantity :
                            {" "}
                            {item.quantity}
                          </p>

                          <p>
                            Price :
                            {" "}
                            ₹ {item.price}
                          </p>

                        </div>

                      </div>

                    ))
                  }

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

export default Orders;