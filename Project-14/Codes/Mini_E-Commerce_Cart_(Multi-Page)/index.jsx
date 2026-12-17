import React,{useState} from "react";
import {BrowserRouter, Routes, Route, NavLink} from "react-router-dom";
import "./styles.css";
import ProductsPage from "./ProductsPage";
import CartPage from "./CartPage";

export default function MiniEcommerceCart(){
  const products = [
    { id: 1, name: "Wireless Mouse", price: 799 },
    { id: 2, name: "Mechanical Keyboard", price: 2499 },
    { id: 3, name: "USB-C Hub", price: 1299 },
    { id: 4, name: "Laptop Stand", price: 999 },
  ];

  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
  }
  function removeFromCart(indexToRemove) {
    const updatedCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(updatedCart);
  }

  return (
    <BrowserRouter>
      <div className="store-container">
        <nav className="navbar">
          <NavLink to="/" className="nav-btn">
            Shop Products
          </NavLink>
          <NavLink to="/cart" className="nav-btn">
            Cart ({cart.length})
          </NavLink>
        </nav>
        
        <Routes>
          <Route
            path="/"
            element={<ProductsPage products={products} addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={<CartPage cart={cart} removeFromCart={removeFromCart} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
