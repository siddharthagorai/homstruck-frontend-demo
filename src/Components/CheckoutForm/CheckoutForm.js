import React, { useContext, useState } from "react";
import emailjs from "@emailjs/browser";
import "./CheckoutForm.css";
import { ShopContext } from "../../Context/ShopContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import IMG_3842 from "../Assets/IMG_3842.JPG";

const CheckoutForm = () => {
  const { cartItems, all_product, getTotalCartAmount } = useContext(ShopContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Parse promo code adjustment string (ADD#### or OFF####)
  const rawAdjustment = location.state?.adjustment || "0";
  let adjustment = 0;
  if (typeof rawAdjustment === 'string') {
    const match = rawAdjustment.match(/(ADD|OFF)(\d+)/i);
    if (match) {
      const amount = parseInt(match[2], 10);
      adjustment = match[1].toUpperCase() === 'ADD' ? amount : -amount;
    }
  } else {
    adjustment = rawAdjustment;
  }

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isChecked, setIsChecked] = useState(false); // For Terms & Conditions checkbox

  const deliveryCharge = 3000;
  const subtotal = getTotalCartAmount();
  const total = subtotal + deliveryCharge + adjustment;

  const getCartSummaryText = () => {
    return all_product
      .filter(item => cartItems[item.id] > 0)
      .map((item, index) =>
        `${index + 1}. ${item.name} | ₹${item.new_price} × ${cartItems[item.id]} = ₹${item.new_price * cartItems[item.id]}\n`
      )
      .join('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      from_name: name,
      email: email,
      address: address,
      phone: phone,
      cart_summary: getCartSummaryText(),
      subtotal: `₹${subtotal}`,
      delivery: `₹${deliveryCharge}`,
      adjustment: adjustment >= 0 ? `+₹${adjustment}` : `-₹${Math.abs(adjustment)}`,
      total: `₹${total}`
    };

    emailjs.send("service_pq8azwa", "template_xf7ozhw", templateParams, "aNHJd1WOcBhpzqPQP")
      .then(() => {
        return emailjs.send("service_pq8azwa", "template_5qtv6mo", templateParams, "aNHJd1WOcBhpzqPQP");
      })
      .then(() => {
        setShowConfirmation(true);
      })
      .catch((error) => {
        alert("❌ Failed to send email. Please try again.");
        console.error("EmailJS Error:", error);
      });
  };

  const handleConfirmOK = () => {
    setShowConfirmation(false);
    setName("");
    setEmail("");
    setAddress("");
    setPhone("");

    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  return (
    <div className="checkout-form-container">
      <h2>CHECKOUT</h2>

      {/* Order Summary */}
      <div className="checkout-summary">
        <div style={{ background: "#f4f4f4", padding: "10px", borderRadius: "6px" }}>
          {all_product
            .filter(product => cartItems[product.id] > 0)
            .map((product, index) => (
              <div key={product.id} style={{ marginBottom: "15px" }}>
                <div style={{ fontWeight: "bold" }}>{index + 1}. {product.name}</div>
                <div style={{ color: "#555" }}>
                  ₹{product.new_price} × {cartItems[product.id]} = ₹{product.new_price * cartItems[product.id]}
                </div>
              </div>
            ))}
          <hr />
          <div>Subtotal: ₹{subtotal}</div>
          <div>Delivery: ₹{deliveryCharge}</div>
          <div>Adjustment: {adjustment >= 0 ? `+₹${adjustment}` : `-₹${Math.abs(adjustment)}`}</div>
          <strong>Estimated Total: ₹{total}</strong>
        </div>
      </div>
{/* Form */}
      <form className="checkout-form" onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

      {/* QR Code */}
      <div className="qr-code-box" style={{
        marginTop: "20px", textAlign: "center", padding: "15px",
        border: "1px dashed #ccc", borderRadius: "8px"
      }}>
        <h3>Make the payment as shown & save a screenshot.</h3>
        <img
          src={IMG_3842}
          alt="Payment QR Code"
          style={{ maxWidth: "300px", marginTop: "10px", borderRadius: "6px" }}
        />
        <h3></h3>
        <h4>Note: Without a full payment of the estimated bill, we can't process your order. For that case, you must contact our staff and complete the payment. Otherwise, your order won't be processed.</h4>
        <h2></h2>
        <h3>After you Place Order, you'll receive a mail/message & our staff will contact you shortly.</h3>
      </div>

      
        <div style={{ marginTop: "10px", display: "flex", alignItems: "center" }}>
          <input
            type="checkbox"
            id="agree-checkbox"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
            required
            style={{ marginRight: "8px" }}
          />
          <label htmlFor="agree-checkbox">
            By proceeding, I agree to the{" "}
            <Link
              to="/TermsCondition"
              style={{ color: "blue", textDecoration: "underline" }}
              onClick={() => window.scrollTo(0, 0)}
            >
              terms & conditions
            </Link>.
          </label>
        </div>

        <button
          type="submit"
          className={`place-order-btn ${!isChecked ? "disabled-btn" : ""}`}
          disabled={!isChecked}
        >
          Place Order
        </button>
      </form>

      {/* Confirmation Popup */}
      {showConfirmation && (
        <div className="confirmation-popup" style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999
        }}>
          <div style={{
            background: "#fff", padding: "20px", borderRadius: "10px",
            width: "300px", textAlign: "left", boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
          }}>
            <h3>✅ Order Placed!</h3>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Address:</strong> {address}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <button onClick={handleConfirmOK} style={{
              marginTop: "10px", padding: "6px 16px", background: "#007bff",
              color: "white", border: "none", borderRadius: "6px", cursor: "pointer"
            }}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutForm;
