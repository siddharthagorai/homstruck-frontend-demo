import React, { useContext, useState } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import { Link, useNavigate } from 'react-router-dom';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);
  const navigate = useNavigate();

  const cartDetails = Object.entries(cartItems)
    .filter(([id, quantity]) => quantity > 0)
    .map(([id, quantity]) => {
      const product = all_product.find(p => p.id === Number(id));
      return {
        ...product,
        quantity,
        totalPrice: product?.new_price * quantity,
      };
    });

  const [promoCode, setPromoCode] = useState('');
  const [adjustment, setAdjustment] = useState(0);

  const handlePromoCodeChange = (e) => {
    setPromoCode(e.target.value);
  };

  const handlePromoCodeSubmit = () => {
    const offPromoRegex = /^OFF(\d+)$/;
    const addPromoRegex = /^ADD(\d+)$/;

    const offMatch = promoCode.match(offPromoRegex);
    const addMatch = promoCode.match(addPromoRegex);

    if (offMatch) {
      const discountAmount = parseInt(offMatch[1], 10);
      setAdjustment(-discountAmount);
    } else if (addMatch) {
      const addAmount = parseInt(addMatch[1], 10);
      setAdjustment(addAmount);
    } else {
      setAdjustment(0);
      alert('Invalid promo code');
    }
  };

  const subtotal = getTotalCartAmount();
  const deliveryCharge = 3000;
  const finalTotal = subtotal + deliveryCharge + adjustment;

  const handleCheckoutClick = () => {
    navigate("/CheckoutForm", { state: { adjustment: promoCode } });
    window.scrollTo(0, 0);
  };

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Goods</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {cartDetails.map((item) => (
        <div key={item.id}>
          <div className="cartitems-format cartitems-format-main">
            <img src={item.image} alt={item.name} className="carticon-product-icon" />
            <p>{item.name}</p>
            <p>₹{item.new_price}</p>
            <button className="cartitems-quantity">{item.quantity}</button>
            <p>₹{item.totalPrice}</p>
            <img
              src={remove_icon}
              alt="Remove"
              className="cartitems-remove-icon"
              onClick={() => removeFromCart(item.id)}
            />
          </div>
          <hr />
        </div>
      ))}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Total Goods Value</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>₹{subtotal}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Delivery Charges</p>
              <p>₹{deliveryCharge}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Bill Adjustment</p>
              <p>{adjustment < 0 ? `-₹${Math.abs(adjustment)}` : `+₹${adjustment}`}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h3>Estimated Bill</h3>
              <h3>₹{finalTotal}</h3>
            </div>
          </div>
          <button onClick={handleCheckoutClick}>CHECKOUT</button>
        </div>

        <div className="cartitems-promocode">
          <p>Got an Adjustment Code? Enter it here. If not, Bill will be adjusted after you confirm the order.</p>
          <div className="cartitems-promobox">
            <input
              type="text"
              placeholder="Adjustment code"
              value={promoCode}
              onChange={handlePromoCodeChange}
            />
            <button onClick={handlePromoCodeSubmit}>SUBMIT</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
