import React from 'react';
import './Offers.css';
import exclusive_image from '../Assets/exclusive_image.png';
import { Link } from 'react-router-dom';

const Offers = () => {
  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Building Dreams?</h1>
        <h1>On A Budget?</h1>
        <p>Explore our budget-friendly options and make your dream project a reality.</p>
        <Link to="/cementbricks">
          <button>CHECK NOW!</button>
        </Link>
      </div>
      <div className="offers-right">
        <img src={exclusive_image} alt="Exclusive Offer" />
      </div>
    </div>
  );
};

export default Offers;
