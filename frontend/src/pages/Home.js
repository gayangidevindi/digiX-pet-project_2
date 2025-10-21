import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Home.css";
import { isAuthenticated } from "../utils/auth";

/**
 * Utility function to format price with space as thousands separator 
 * (e.g., 320000 -> "320 000.00").
 * @param {number} price - The numeric price to format.
 * @returns {string} The formatted price string.
 */
const formatPrice = (price) => {
  const numericPrice = parseFloat(price);
  if (isNaN(numericPrice) || numericPrice === null) {
    return "Price Not Available";
  }
  const formatted = numericPrice.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return formatted;
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [flashSaleTime, setFlashSaleTime] = useState(3600);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const navigate = useNavigate();

  // ✅ Hero section images using process.env.PUBLIC_URL
  const heroImages = [
    `${process.env.PUBLIC_URL}/images/frontbk.webp`,
    `${process.env.PUBLIC_URL}/images/bk2.jpeg`,
    `${process.env.PUBLIC_URL}/images/bk3.jpg`,
    `${process.env.PUBLIC_URL}/images/bk4.jpg`,
  ];

  // Hero image transition effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        let data = res.data;
        data = data.map((p) => ({
          ...p,
          price: p.price ? parseFloat(p.price) : null,
        }));
        setProducts(data);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSaleTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Back to Top Button
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prepare 10 product cards
  const displayedProducts = [];
  if (products.length > 0) {
    while (displayedProducts.length < 10) {
      displayedProducts.push(...products);
    }
  }
  const finalProducts = displayedProducts.slice(0, 10);

  const featuredCollections = products.slice(0, 4);
  const categories = ["All", ...new Set(products.map((p) => p.category || "Other"))];

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    if (!isAuthenticated()) {
      navigate("/signin");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const userCartKey = user ? `cart_${user.id}` : "cart_guest";

    const existingCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
    const existingIndex = existingCart.findIndex((item) => item._id === product._id);

    if (existingIndex !== -1) {
      existingCart[existingIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(userCartKey, JSON.stringify(existingCart));
    alert(`${product.name} added to cart!`);
  };

  const scrollCollections = (direction) => {
    const container = document.getElementById("collections-container");
    if (direction === "left") container.scrollBy({ left: -300, behavior: "smooth" });
    else container.scrollBy({ left: 300, behavior: "smooth" });
  };

  // Handle Newsletter
  const handleSubscribe = () => {
    if (!newsletterEmail) {
      alert("Please enter a valid email.");
      return;
    }
    alert(`Thank you for subscribing with ${newsletterEmail}!`);
    setNewsletterEmail("");
  };

  // Filtered products
  const filteredProducts = finalProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Format time for countdown
  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="home-container">
      {/* Hero section with transition effect */}
      <div className="hero-section">
        {heroImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index + 1}`}
            className={`hero-image ${index === currentImage ? "active" : ""}`}
          />
        ))}
        <div className="hero-text">
          <h1>Welcome to DigiX</h1>
          <p>Find the latest gadgets and accessories at unbeatable prices!</p>
          <button onClick={() => navigate("/products")} className="hero-btn">Shop Now</button>
        </div>
      </div>

      {/* Flash Sale Countdown */}
      <div className="flash-sale">
        <h2>⚡ Flash Sale Ends In: {formatTime(flashSaleTime)}</h2>
      </div>

      {/* Featured Collections */}
      <h2 className="section-title">Featured Collections</h2>
      <div className="collections-wrapper">
        <button className="scroll-btn left" onClick={() => scrollCollections("left")}>&lt;</button>
        <div className="collections-grid" id="collections-container">
          {featuredCollections.map((p, index) => (
            <div
              key={index}
              className="collection-card animate-card"
              onClick={() => navigate(`/products/${p._id}`)}
            >
              {p.isNew && <span className="badge new">New</span>}
              {p.isOnSale && <span className="badge sale">Sale</span>}
              <img
                src={
                  p.image
                    ? `${process.env.PUBLIC_URL}/images/${p.image}`
                    : `${process.env.PUBLIC_URL}/images/product-placeholder.jpg`
                }
                alt={p.name}
              />
              <h3>{p.name}</h3>
              <p>Rs.{formatPrice(p.price)}</p> 
            </div>
          ))}
        </div>
        <button className="scroll-btn right" onClick={() => scrollCollections("right")}>&gt;</button>
      </div>

      {/* About Section */}
      <div className="about-shop">
        <h2>About DigiX</h2>
        <p>
          DigiX has been bringing the latest gadgets and accessories to tech enthusiasts since 2020.
          Our mission is to provide high-quality products at unbeatable prices, backed by excellent customer service.
          Explore our collections and find the perfect device for you.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Featured Products */}
      <h2 className="section-title">Featured Products</h2>
      <div className="products-grid">
        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          filteredProducts.map((p, index) => (
            <div className="product-card animate-card" key={index}>
              {p.isNew && <span className="badge new">New</span>}
              {p.isOnSale && <span className="badge sale">Sale</span>}
              <img
                loading="lazy"
                src={
                  p.image
                    ? `${process.env.PUBLIC_URL}/images/${p.image}`
                    : `${process.env.PUBLIC_URL}/images/product-placeholder.jpg`
                }
                alt={p.name}
              />
              <h3>{p.name}</h3>
              <p>Rs.{formatPrice(p.price)}</p> 
              <div className="card-buttons">
                <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
                <button onClick={() => navigate("/details")}>View Details</button>
              </div>
            </div>
          ))
        )}
      </div>

      <button className="product-page-btn" onClick={() => navigate("/products")}>
        View All Products
      </button>

      {/* Newsletter Section */}
      <div className="newsletter">
        <h2>Subscribe to our Newsletter</h2>
        <p>Get the latest deals and product updates straight to your inbox.</p>
        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
          />
          <button onClick={handleSubscribe}>Subscribe</button>
        </div>
      </div>

      {/* Testimonials */}
      <div className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card animate-card">
            <p>"Amazing products and quick delivery! Highly recommend DigiX."</p>
            <h4>- Alex J.</h4>
          </div>
          <div className="testimonial-card animate-card">
            <p>"Customer service is top-notch, and the prices are unbeatable."</p>
            <h4>- Maria L.</h4>
          </div>
          <div className="testimonial-card animate-card">
            <p>"I found everything I needed and more. Love this store!"</p>
            <h4>- John K.</h4>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      {showTopBtn && (
        <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ⬆ 
        </button>
      )}
    </div>
  );
}
