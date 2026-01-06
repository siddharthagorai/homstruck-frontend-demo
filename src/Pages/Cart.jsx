import React from 'react';
import CartItems from '../Components/CartItems/CartItems';
import './CSS/Cart.css'

const Cart = () => {
  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      <CartItems />
    </div>
  );
};

export default Cart;
