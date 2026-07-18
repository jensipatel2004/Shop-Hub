import "./PaymentSuccess.css";
import { Link } from "react-router-dom";

function PaymentSuccess() {

  return (

    <div className="success-page">

      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>
          Payment Successful
        </h1>

        <h2>
          Thank you for shopping with us.
        </h2>

        <p>
          Your order has been placed successfully.
        </p>

        <div className="success-buttons">

          <Link
            to="/orders"
            className="order-btn"
          >
            View Orders
          </Link>

          <Link
            to="/"
            className="home-btn"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </div>

  );

}

export default PaymentSuccess;

