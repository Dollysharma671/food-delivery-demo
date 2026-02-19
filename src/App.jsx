import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Login from "./Pages/LogIn";
import Cart from "./Pages/Cart";
import Dashboard from "./Pages/Dashboard";
// import Dashboard from "./pages/Dashboard";
import Checkout from "./Pages/Checkout";

import CartProvider from "./context/CartContext";
import AuthProvider from "./Context/AuthContext";
import ProtectedRoute from "./Components/ProtectedRoute";


function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>

        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
