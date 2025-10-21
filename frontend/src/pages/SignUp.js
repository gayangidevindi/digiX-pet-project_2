import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./SignUp.css";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      if (value.length < 6) setPasswordStrength("Weak ❌");
      else if (value.length < 10) setPasswordStrength("Medium ⚠️");
      else setPasswordStrength("Strong ✅");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    console.log("📤 Sending data:", form);

    try {
      const res = await API.post("/auth/register", {
        username: form.username,
        email: form.email,
        password: form.password,
        address: form.address
      });
      alert(res.data.message || "User registered successfully ✅");
      navigate("/signin");
    } catch (err) {
      console.error("❌ Error response:", err.response?.data || err.message);
      alert("Error: " + (err.response?.data?.error || "Something went wrong"));
    }
  };

  const handleGoogleSignup = () => {
    window.location.href = "http://localhost:5000/auth/google"; 
  };

  const handleFacebookSignup = () => {
    window.location.href = "http://localhost:5000/auth/facebook"; 
  };

  return (
    <div
      className="signup-container"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/images/bk1.webp)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div className="signup-box">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Enter your address"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "🔓" : "🔒"}
              </span>
            </div>
            {form.password && (
              <p
                className={`password-strength ${
                  passwordStrength.includes("Weak")
                    ? "weak"
                    : passwordStrength.includes("Medium")
                    ? "medium"
                    : "strong"
                }`}
              >
                {passwordStrength}
              </p>
            )}
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <div className="password-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              <span
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? "🔓" : "🔒"}
              </span>
            </div>
          </div>

          <button type="submit" className="signup-btn">Sign Up</button>
        </form>

        <div className="divider"><span>OR</span></div>

        <div className="social-buttons">
          <button className="google-btn" onClick={handleGoogleSignup}>
            <img src={`${process.env.PUBLIC_URL}/images/google-icon.png`} alt="Google" />
            Sign up with Google
          </button>
          <button className="facebook-btn" onClick={handleFacebookSignup}>
            <img src={`${process.env.PUBLIC_URL}/images/facebook-icon.webp`} alt="Facebook" />
            Sign up with Facebook
          </button>
        </div>

        <p className="signin-link">
          Already have an account?{" "}
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/signin")}>
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
}
