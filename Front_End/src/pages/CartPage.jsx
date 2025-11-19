import React, { useState, useEffect } from "react";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  const shippingFee = 5.99;

  // Load cart items from localStorage on component mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cartItems");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  const handleQuantityChange = (id, newQuantity) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const handleCheckout = () => {
    alert("Proceeding to checkout...");
  };

  const calculateTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h1>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            {cartItems.map((item) => (
              <CartItem
                key={`${item.id}-${item.size}-${item.color}`} // unique key for variations
                product={item}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemoveItem}
              />
            ))}
            {cartItems.length === 0 && (
              <p className="text-gray-600">Your cart is empty!</p>
            )}
          </div>
          <div className="w-full lg:w-1/3">
            <CartSummary
              total={calculateTotal()}
              shipping={shippingFee}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CartPage;
