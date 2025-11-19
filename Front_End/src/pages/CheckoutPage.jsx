import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PaymentMethod from "../components/PaymentMethod";
import ShippingAddress from "../components/ShippingAddress";
import OrderReceipt from "../components/OrderReciept";
import axios from "axios";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { total = 0, shipping = 0, grandTotal = 0 } = location.state || {};

  const [receiverName, setReceiverName] = useState("");
  const [receiverAddress, setReceiverAddress] = useState("");


  const [showPaymentMethod, setShowPaymentMethod] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [isAddressValid, setIsAddressValid] = useState(false); // Track address validity

  const handlePlaceOrder = () => {
    setShowPaymentMethod(true);
  };

  const handlePaymentSelection = (method) => {
    setSelectedPaymentMethod(method);
  };

  const proceedToThankYou = () => {
    setShowConfirmationModal(true);
  };

  const confirmOrder = async () => {
    try {
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

      const user = JSON.parse(localStorage.getItem("user")); // Assuming you stored the object as `user`
      const BuyerId = user?.userId;

      if (
        !BuyerId ||
        !receiverName.trim() ||
        !receiverAddress.trim() ||
        cartItems.length === 0 ||
        !selectedPaymentMethod
      ) {
        alert("Missing required information to place the order.");
        return;
      }

      const payload = {
        BuyerId,
        receiverName,
        receiverAddress,
        paymentMethod: selectedPaymentMethod,
        CartItems: cartItems,
        totalAmount: total,
        shippingCost: shipping,
        grandTotal: grandTotal,
      };

      const response = await axios.post(
        "http://localhost:5000/api/cart/checkout",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Check response success
      if (response.status === 200) {
        localStorage.removeItem("cartItems");
        navigate("/thank-you");
      } else {
        throw new Error("Order placement failed.");
      }
    } catch (err) {
      console.error("Error confirming order:", err);
      alert("Something went wrong. Please try again.");
    }
  };




  const cancelOrder = () => {
    setShowConfirmationModal(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Shipping Details */}
          <ShippingAddress
            onAddressChange={setIsAddressValid}
            onNameChange={setReceiverName}
            onAddressUpdate={setReceiverAddress}
          />


          {/* Order Receipt */}
          <div>
            <OrderReceipt total={total} shipping={shipping} grandTotal={grandTotal} />
            <button
              onClick={handlePlaceOrder}
              disabled={!isAddressValid} // Disable if address is invalid
              className={`w-full mt-4 py-2 px-4 rounded-md shadow-md transition ${isAddressValid
                ? "bg-emerald-600 text-white hover:bg-emerald-700 border-none"
                : "bg-gray-400 text-gray-600 cursor-not-allowed border-none"
                }`}
            >
              Place Order
            </button>
          </div>
        </div>

        {showPaymentMethod && (
          <div className="mt-6 bg-white p-4 rounded-md shadow-md">
            <h3 className="text-xl font-semibold mb-4">Confirm Payment Method</h3>
            <PaymentMethod onPaymentSelect={handlePaymentSelection} />
            <button
              onClick={proceedToThankYou}
              disabled={!selectedPaymentMethod}
              className={`w-full mt-4 py-2 px-4 rounded-md shadow-md transition ${selectedPaymentMethod
                ? "bg-emerald-600 text-white hover:bg-emerald-700 border-none"
                : "bg-gray-400 text-gray-600 cursor-not-allowed hover: border-none"
                }`}
            >
              Proceed to Confirmation
            </button>
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmationModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-md shadow-md text-center">
              <h3 className="text-xl font-semibold mb-4">Confirm Order Placement</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to place the order?</p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={confirmOrder}
                  className="bg-emerald-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-emerald-700 border-none transition"
                >
                  Confirm
                </button>
                <button
                  onClick={cancelOrder}
                  className="bg-gray-400 text-white py-2 px-4 rounded-md shadow-md hover:bg-gray-500 border-none transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
