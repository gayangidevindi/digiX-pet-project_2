import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/" className="logo-link">DigiX</Link>
        </div>

        {/* Navigation */}
        <nav className="nav">
          <Link to="/home" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/about" className="nav-link">About</Link>
            <Link to="/services" className="nav-link">Services</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>

        {/* Right Section */}
        <div className="actions">
          <Link to="/signin" className="signin">Sign In</Link>

          <Link to="/signup" className="signup">Sign Up</Link>

          <Link to="/cart" className="cart">
            <ShoppingCart className="cart-icon" />
            <span className="cart-badge">2</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
