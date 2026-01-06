import React from 'react';
import './Breadcrum.css';
import arrow_icon from '../Assets/breadcrum_arrow.png';

const Breadcrum = (props) => {
  const { product } = props;
  return (
    <div className="breadcrum">
      <span className="home-link">Home</span>
      <img src={arrow_icon} alt="Arrow Icon" className="arrow-icon" />
      <span className="shop-link">Shop</span>
      <img src={arrow_icon} alt="Arrow Icon" className="arrow-icon" />
      <span className="category-link">{product.category}</span>
      <img src={arrow_icon} alt="Arrow Icon" className="arrow-icon" />
      <span className="product-link">{product.name}</span>
    </div>
  );
};

export default Breadcrum;
