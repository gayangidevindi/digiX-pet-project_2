import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div 
      className="landing-container"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL + '/images/bk.webp'})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
      }}
    >
      <div className="landing-overlay"></div>

      <div className="landing-content">
        <h1 className="landing-title">Welcome to DigiX</h1>
        <p className="landing-subtitle">
          Your one-stop shop for tech gadgets, electronics, and modern devices.
        </p>
        <div className="landing-buttons">
          <button
            className="landing-btn primary-btn"
            onClick={() => navigate("/signup")}
          >
            Get Started
          </button>
          <button
            className="landing-btn secondary-btn"
            onClick={() => navigate("/signin")}
          >
            Log In
          </button>
        </div>
      </div>

      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} DigiX. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
