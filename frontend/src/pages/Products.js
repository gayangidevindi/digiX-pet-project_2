import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../api";
import "./Products.css";
import { isAuthenticated } from "../utils/auth";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

/**
 * Utility function to format price with space as thousands separator 
 * (e.g., 320000 -> "320 000.00").
 * @param {number} price - The numeric price to format.
 * @returns {string} The formatted price string.
 */
const formatPrice = (price) => {
  if (typeof price !== 'number' || isNaN(price) || price === null) {
    return '0.00';
  }
  return price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [quickView, setQuickView] = useState(null);

  const navigate = useNavigate();
  const query = useQuery();
  const category = query.get("category");

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        let data = res.data;
        data = data.map((p) => ({
          ...p,
          rating: p.rating || 0,
          price: p.price ? parseFloat(p.price) : null,
        }));
        setProducts(data);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    let filtered = products;
    if (category) filtered = filtered.filter((p) => p.category === category);

    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortOption === "priceLow") {
      filtered.sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
    } else if (sortOption === "priceHigh") {
      filtered.sort((a, b) => (b.price || -Infinity) - (a.price || -Infinity));
    } else if (sortOption === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(filtered);
  }, [searchTerm, sortOption, products, category]);

  const addToCart = (product) => {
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

  const updateRating = (productId, newRating) => {
    const updatedProducts = products.map((p) =>
      p._id === productId ? { ...p, rating: newRating } : p
    );
    setProducts(updatedProducts);
  };

  return (
    <div className="products-container">
      <h1>All Products {category && `(${category})`}</h1>

      <div className="product-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="default">Sort By</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="name">Alphabetical</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="no-products">No products found.</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((p) => (
            <div className="product-card" key={p._id}>
              {p.isNew && <span className="badge new">New</span>}
              {p.sale && <span className="badge sale">Sale</span>}

              <div className="image-wrapper">
                <img
                  src={p.image ? `${process.env.PUBLIC_URL}/images/${p.image}` : `${process.env.PUBLIC_URL}/images/product-placeholder.jpg`}
                  alt={p.name}
                />
                <div className="overlay">
                  <button onClick={() => setQuickView(p)}>Quick View</button>
                </div>
              </div>

              <h3>{p.name}</h3>
              <p>
                {!p.price || isNaN(p.price)
                  ? 'Price Not Available'
                  : `Rs.${formatPrice(p.price)}`}
              </p>

              <div className="rating">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={i < p.rating ? "filled" : ""}
                    onClick={() => updateRating(p._id, i + 1)}
                  >
                    ★
                  </span>
                ))}
              </div>

              <div className="card-buttons">
                <button onClick={() => addToCart(p)}>Add to Cart</button>
                <button onClick={() => navigate("/details")}>View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {quickView && (
        <div className="modal-backdrop" onClick={() => setQuickView(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{quickView.name}</h2>
            <img
              src={quickView.image ? `${process.env.PUBLIC_URL}/images/${quickView.image}` : `${process.env.PUBLIC_URL}/images/product-placeholder.jpg`}
              alt={quickView.name}
            />
            <p>
              Price: {!quickView.price || isNaN(quickView.price)
                ? ' Price Not Available'
                : ` Rs.${formatPrice(quickView.price)}`}
            </p>
            <p>{quickView.description || "No description available."}</p>

            <div className="rating">
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  className={i < quickView.rating ? "filled" : ""}
                  onClick={() => updateRating(quickView._id, i + 1)}
                >
                  ★
                </span>
              ))}
            </div>

            <button
              onClick={() => {
                addToCart(quickView);
                setQuickView(null);
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
