
import "./Payment.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Payment() {

  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const payNow = async () => {

    if (!method) {
      alert("Please select a payment method");
      return;
    }

    try {

      setLoading(true);

      await api.post(
        "orders/place/",
        {
          payment_method: method
        }
      );

      setTimeout(() => {

        navigate("/payment-success");

      }, 2000);

    } catch (error) {

      console.log(error);

      alert("Payment failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="payment-page">

      <div className="payment-box">

        <h1>
          Select Payment Method
        </h1>

        <label>
          <input
            type="radio"
            value="COD"
            checked={method === "COD"}
            onChange={(e) =>
              setMethod(e.target.value)
            }
          />

          Cash On Delivery
        </label>

        <label>
          <input
            type="radio"
            value="UPI"
            checked={method === "UPI"}
            onChange={(e) =>
              setMethod(e.target.value)
            }
          />

          UPI
        </label>

        <label>
          <input
            type="radio"
            value="Card"
            checked={method === "Card"}
            onChange={(e) =>
              setMethod(e.target.value)
            }
          />

          Credit / Debit Card
        </label>

        <button
          className="pay-btn"
          onClick={payNow}
        >
          {
            loading
              ? "Processing..."
              : "Pay Now"
          }
        </button>

      </div>

    </div>

  );

}

export default Payment;

