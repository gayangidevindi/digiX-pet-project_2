import React from "react";
import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Payment Successful!</h1>
      <p>Thank you for your order.</p>
      <Link to="/home">
        <button style={{ padding: "10px 20px", marginTop: "20px" }}>
          Go to Home
        </button>
      </Link>
    </div>
  );
}
