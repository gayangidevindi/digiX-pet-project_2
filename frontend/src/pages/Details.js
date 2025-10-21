import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Details.css";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(null);

  const idToCategory = {
    "1": "Electronics",
    "2": "Mobiles",
    "3": "Laptops",
    "4": "Gaming",
    "5": "Home Appliances",
    "6": "Accessories",
  };

  const activeCategory = id ? idToCategory[id] : null;

  const sectors = [
    {
      key: "Electronics",
      title: "Electronics",
      summary:
        "The Electronics sector covers a wide range of devices including TVs, audio systems, cameras, and smart home gadgets. These products emphasize display quality, performance, connectivity, and smart features.",
      details:
        "Electronics buyers often look for product durability, warranty details, advanced features like HDR for TVs, noise cancellation for audio devices, and seamless pairing for smart home ecosystems. Price-to-performance and brand reliability play a major role in purchase decisions.",
      icon: "💻",
    },
    {
      key: "Mobiles",
      title: "Mobiles & Smartphones",
      summary:
        "Mobiles include smartphones, basic phones, and related accessories. This sector focuses on camera quality, battery life, processing power, and software/ecosystem support.",
      details:
        "Smartphone shoppers consider camera specs, screen refresh rate, battery capacity, fast charging, chipset performance, and OS updates. Carrier compatibility and after-sales support are also important. Flagship, mid-range and budget product tiers serve different user segments.",
      icon: "📱",
    },
    {
      key: "Laptops",
      title: "Laptops & Computers",
      summary:
        "Laptops and computers are essential for work, education, and entertainment. Buyers usually compare performance, portability, and build quality.",
      details:
        "Shoppers look at processor generation, RAM, storage type (SSD vs HDD), display quality, battery life, and graphics capabilities. Lightweight ultrabooks appeal to professionals, while gaming laptops focus on GPUs, cooling systems, and high-refresh-rate displays.",
      icon: "🖥️",
    },
    {
      key: "Gaming",
      title: "Gaming & Consoles",
      summary:
        "The Gaming sector includes consoles, gaming PCs, handhelds, and peripherals. Performance, frame rates, and game library availability are key factors.",
      details:
        "Gamers often evaluate GPU/CPU performance, VRR/refresh rate support, exclusive titles, backward compatibility, and online subscription services. Accessories like gaming mice, keyboards, and headsets are also important for competitive and immersive play.",
      icon: "🎮",
    },
    {
      key: "Home Appliances",
      title: "Smart Home & Appliances",
      summary:
        "Smart home appliances include smart TVs, refrigerators, washing machines, microwaves, and IoT-enabled devices. Energy efficiency and connectivity are major factors.",
      details:
        "Shoppers focus on capacity, energy ratings, warranty, and smart features (e.g. Wi-Fi, app control, voice assistant integration). Installation and after-sales service support often influence buying decisions for larger appliances.",
      icon: "🏠",
    },
    {
      key: "Accessories",
      title: "Tech Accessories",
      summary:
        "Accessories include chargers, cases, cables, headphones, smartwatches, and other add-ons that enhance the main devices.",
      details:
        "Accessories are impulse-friendly purchases. Buyers consider compatibility, build quality, certifications (e.g. fast-charge standards), and price. Bundles and cross-sell recommendations often boost average order value.",
      icon: "🔌",
    },
  ];

  useEffect(() => {
    if (activeCategory) {
      const el = document.getElementById(`sector-${activeCategory}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeCategory]);

  return (
    <div className="detail-sectors-page">
      <div className="detail-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1>Product Sectors & What to Know</h1>
        <p className="subtitle">
          Helpful overviews for different product categories — learn what matters when buying.
        </p>
      </div>

      <div className="sectors-grid">
        {sectors.map((s) => {
          const isActive = activeCategory === s.key;
          const isExpanded = expanded === s.key;

          return (
            <article
              className={`sector-card ${isActive ? "sector-active" : ""}`}
              id={`sector-${s.key}`}
              key={s.key}
            >
              <header className="sector-header">
                <h2>
                  <span className="sector-icon">{s.icon}</span> {s.title}
                </h2>
                {isActive && <span className="badge">Related to selected product</span>}
              </header>

              <p className="sector-summary">{s.summary}</p>

              <div
                className={`sector-details-container ${isExpanded ? "expanded" : ""}`}
              >
                {isExpanded && (
                  <div className="sector-details">
                    <p>{s.details}</p>
                  </div>
                )}
              </div>

              <button
                className="toggle-btn"
                onClick={() => setExpanded(isExpanded ? null : s.key)}
                aria-expanded={isExpanded}
              >
                {isExpanded ? "Show less ▲" : "Learn more ▼"}
              </button>
            </article>
          );
        })}
      </div>

      <div className="detail-footer-note">
        <p>
          Tip: Click <em>Learn more</em> on any sector to expand additional details. If you reached
          this page from a product's details, the related sector is highlighted.
        </p>
      </div>
    </div>
  );
}
