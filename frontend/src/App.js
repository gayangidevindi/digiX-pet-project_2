// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import Details from "./pages/Details";
import Products from "./pages/Products";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Utils
import { isAuthenticated } from "./utils/auth.js";

// Styles
import "./App.css";

// ProtectedRoute wrapper
function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/signin" replace />;
}

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Landing />} />

        {/* Public auth pages */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Protected pages */}
        <Route path="/home" element={  <ProtectedRoute>  <Home />  </ProtectedRoute>  }  />
        <Route  path="/products" element={ <ProtectedRoute><Products />  </ProtectedRoute>   }  />
        <Route         path="/cart" element={  <ProtectedRoute> <Cart /></ProtectedRoute>  }    />
        <Route          path="/details" element={ <ProtectedRoute> <Details /> </ProtectedRoute>} />
        <Route        path="/about"  element={ <ProtectedRoute> <About /> </ProtectedRoute> } />
        <Route         path="/services"         element={           <ProtectedRoute>             <Services />           </ProtectedRoute>         }       />
        <Route        path="/contact"         element={           <ProtectedRoute>             <Contact />           </ProtectedRoute>         }       />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-cancel" element={<PaymentCancel />} />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
