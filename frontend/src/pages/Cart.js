import { useState, useEffect } from "react";
import "./Cart.css";

// Stripe public key from your Stripe dashboard
const STRIPE_PUBLIC_KEY = "pk_test_XXXXXXXXXXXXXXXXXXXXXXXX"; 
const BACKEND_URL = "http://localhost:5000";

/**
 * Utility function to format price with space as thousands separator 
 */
const formatPrice = (price) => {
  if (typeof price !== 'number' || isNaN(price)) return '0.00';
  return price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

export default function Cart() {
  const user = JSON.parse(localStorage.getItem("user"));
  const userCartKey = user ? `cart_${user.id}` : "cart_guest";

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(userCartKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [total, setTotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [discountCode, setDiscountCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [savedItems, setSavedItems] = useState([]);

  useEffect(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const calculatedTax = +(subtotal * 0.0001).toFixed(2);
    const calculatedShipping = subtotal > 10000 ? 0 : 500;
    setTax(calculatedTax);
    setShipping(calculatedShipping);
    setTotal(subtotal + calculatedTax + calculatedShipping - discountAmount);
    localStorage.setItem(userCartKey, JSON.stringify(cartItems));
  }, [cartItems, discountAmount, userCartKey]);

  const updateQuantity = (id, quantity) => {
    setCartItems(prev =>
      prev.map(item => item._id === id ? { ...item, quantity: quantity < 1 ? 1 : quantity } : item)
    );
  };

  const removeItem = id => setCartItems(prev => prev.filter(item => item._id !== id));

  const saveForLater = id => {
    const item = cartItems.find(i => i._id === id);
    setSavedItems(prev => [...prev, item]);
    removeItem(id);
  };

  const restoreSavedItem = id => {
    const item = savedItems.find(i => i._id === id);
    setCartItems(prev => [...prev, item]);
    setSavedItems(prev => prev.filter(i => i._id !== id));
  };

  const applyDiscount = () => {
    if (discountCode === "SAVE10") setDiscountAmount(10);
    else if (discountCode === "SAVE20") setDiscountAmount(20);
    else setDiscountAmount(0);
  };

  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [codDetails, setCodDetails] = useState({ name: "", address: "", phone: "" });

  const handleCODChange = e => {
    const { name, value } = e.target;
    setCodDetails(prev => ({ ...prev, [name]: value }));
  };

  // Stripe Online Payment
  const handleStripePayment = async () => {
    if (cartItems.length === 0) return alert("Your cart is empty!");

    try {
      const res = await fetch(`${BACKEND_URL}/api/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartItems, userId: user?.id || null }),
      });

      const data = await res.json();
      if (!data.sessionId) throw new Error("Failed to create Stripe session.");

      const stripe = window.Stripe(STRIPE_PUBLIC_KEY);
      await stripe.redirectToCheckout({ sessionId: data.sessionId });
    } catch (err) {
      console.error("Stripe checkout error:", err);
      alert("Payment failed. Please try again.");
    }
  };

  const handleCODPayment = () => {
    const { name, address, phone } = codDetails;
    if (!name || !address || !phone) return alert("Please fill in all required details for COD.");
    alert(`Order placed successfully! 
Name: ${name} 
Address: ${address} 
Phone: ${phone} 
Total: Rs.${formatPrice(total)}
Payment Method: COD`);
  };

  const handlePayment = () =>
    paymentMethod === "stripe" ? handleStripePayment() : handleCODPayment();

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-table">
            <div className="cart-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span>Action</span>
            </div>

            {cartItems.map(item => (
              <div className="cart-row" key={item._id}>
                <div className="cart-product">
                  <img
                    src={item.image ? `${process.env.PUBLIC_URL}/images/${item.image}` : `${process.env.PUBLIC_URL}/images/product-placeholder.jpg`}
                    alt={item.name}
                  />
                  <span>{item.name}</span>
                </div>
                <span>Rs.{formatPrice(item.price)}</span>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={e => updateQuantity(item._id, parseInt(e.target.value))}
                />
                <span>Rs.{formatPrice(item.price * item.quantity)}</span>
                <div className="cart-actions">
                  <button className="remove-btn" onClick={() => removeItem(item._id)}>Remove</button>
                  <button className="save-btn" onClick={() => saveForLater(item._id)}>Save for later</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>Rs.{formatPrice(cartItems.reduce((a, i) => a + i.price * i.quantity, 0))}</span>
            </div>
            <div className="summary-row"><span>Tax (0.01%):</span><span>Rs.{formatPrice(tax)}</span></div>
            <div className="summary-row"><span>Shipping:</span><span>Rs.{formatPrice(shipping)}</span></div>
            {discountAmount > 0 && <div className="summary-row"><span>Discount:</span><span>- Rs.{formatPrice(discountAmount)}</span></div>}
            <div className="summary-row total-row"><span>Total:</span><span>Rs.{formatPrice(total)}</span></div>
          </div>

          <div className="discount-section">
            <input type="text" placeholder="Enter discount code" value={discountCode} onChange={e => setDiscountCode(e.target.value)} />
            <button onClick={applyDiscount}>Apply</button>
          </div>

          {savedItems.length > 0 && (
            <div className="saved-items">
              <h3>Saved for Later</h3>
              {savedItems.map(item => (
                <div key={item._id} className="saved-item">
                  <span>{item.name}</span>
                  <button onClick={() => restoreSavedItem(item._id)}>Move to Cart</button>
                </div>
              ))}
            </div>
          )}

          <div className="payment-section">
            <h2>Select Payment Method</h2>
            <div className="payment-options">
              <label>
                <input type="radio" value="stripe" checked={paymentMethod === "stripe"} onChange={e => setPaymentMethod(e.target.value)} />
                Online Payment (Stripe)
              </label>
              <label>
                <input type="radio" value="cod" checked={paymentMethod === "cod"} onChange={e => setPaymentMethod(e.target.value)} />
                Cash on Delivery (COD)
              </label>
            </div>

            {paymentMethod === "cod" && (
              <div className="cod-form">
                <input type="text" name="name" placeholder="Full Name" value={codDetails.name} onChange={handleCODChange} />
                <input type="text" name="address" placeholder="Address" value={codDetails.address} onChange={handleCODChange} />
                <input type="text" name="phone" placeholder="Phone Number" value={codDetails.phone} onChange={handleCODChange} />
              </div>
            )}

            <button className="payhere-btn" onClick={handlePayment}>
              {paymentMethod === "stripe" ? "Pay with Stripe" : `Place Order (Rs.${formatPrice(total)})`}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
