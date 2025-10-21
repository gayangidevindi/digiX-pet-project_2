import jwtDecode from "jwt-decode"; // default import

// Get token from localStorage
export const getToken = () => {
  return localStorage.getItem("token");
};

// Check if token is expired
export const isTokenExpired = (token) => {
  try {
    const decoded = jwtDecode(token); // decode JWT
    return decoded.exp * 1000 < Date.now(); // exp is in seconds → convert to ms
  } catch (err) {
    return true; // invalid or corrupted token
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;
  return !isTokenExpired(token);
};

// Logout user
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user"); // remove user info as well
};
