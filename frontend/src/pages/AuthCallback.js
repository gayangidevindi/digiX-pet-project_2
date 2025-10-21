import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    const username = urlParams.get("username");
    const email = urlParams.get("email");
    const id = urlParams.get("id");

    if (token && email) {
      // ✅ Save to localStorage
      localStorage.setItem("authToken", token);
      localStorage.setItem(
        "user",
        JSON.stringify({ id, username, email })
      );

      console.log("✅ OAuth login successful:", { id, username, email });

      // Redirect to dashboard/home
      navigate("/dashboard"); // change this to where you want users to land
    } else {
      console.error("❌ Missing token or email in callback URL");
      navigate("/signin");
    }
  }, [navigate]);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "1.2rem",
      }}
    >
      ⏳ Finishing login... Please wait.
    </div>
  );
}
