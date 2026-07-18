import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar/AdminSidebar";
import api from "../services/api";

import "./OrdersManagement.css";

function OrdersManagement() {

  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState("");

  
  const fetchOrders = async () => {

    try {

      const res = await api.get("orders/");

      setOrders(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchOrders();

  }, []);

  
  const fetchSingleOrder = async () => {

    if (!orderId) return;

    try {

      const res = await api.get(`orders/${orderId}/`);

      setOrders([res.data]);

    } catch (err) {

      console.log(err);

      alert("Order not found");

    }

  };

  
  const showAllOrders = async () => {

    try {

      const res = await api.get("orders/");

      setOrders(res.data);

      setOrderId("");

    } catch (err) {

      console.log(err);

    }

  };

  
  const updateStatus = async (id, status) => {

    try {

      await api.put(
        `orders/status/${id}/`,
        {
          status
        }
      );

      fetchOrders();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="admin-layout">

      <AdminSidebar />

      <div className="admin-content">

        <h1>Orders Management</h1>

        
        <div className="search-box">

          <input
            type="number"
            placeholder="Enter Order ID"
            value={orderId}
            onChange={(e) =>
              setOrderId(e.target.value)
            }
          />

          <button
            className="search-btn"
            onClick={fetchSingleOrder}
          >
            Search
          </button>

          <button
            className="all-btn"
            onClick={showAllOrders}
          >
            Show All
          </button>

        </div>

        {
          orders.map((order) => (

            <div
              className="order-card"
              key={order.id}
            >

              <div className="order-top">

                <div>

                  <h2>
                    Order #{order.id}
                  </h2>

                  <p>
                    User ID :
                    {" "}
                    {order.user}
                  </p>

                  <p>
                    Payment Status :
                    {" "}
                    {
                      order.payment_status
                        ? "Paid"
                        : "Pending"
                    }
                  </p>

                  <p>
                    Status :
                    {" "}
                    {order.status}
                  </p>

                  <p>
                    Amount :
                    {" "}
                    ₹ {order.total_amount}
                  </p>

                  <p>
                    Created :
                    {" "}
                    {
                      new Date(
                        order.created_at
                      ).toLocaleString()
                    }
                  </p>

                </div>

                <div>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(
                        order.id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Shipped">
                      Shipped
                    </option>

                    <option value="Delivered">
                      Delivered
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>

              </div>

              <h3>
                Ordered Items
              </h3>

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

                        <h4>
                          {item.product_name}
                        </h4>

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
        }

      </div>

    </div>

  );

}

export default OrdersManagement;