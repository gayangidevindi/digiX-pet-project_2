import React from "react";
import { Link } from "react-router-dom";

export default function PaymentCancel() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Payment Cancelled</h1>
      <p>Your payment was not completed.</p>
      <Link to="/cart">
        <button style={{ padding: "10px 20px", marginTop: "20px" }}>
          Back to Cart
        </button>
      </Link>
    </div>
  );
}
