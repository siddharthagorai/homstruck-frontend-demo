import React from 'react';
import './Hero.css';
import hand_icon from '../Assets/hand_icon.png';
import arrow_icon from '../Assets/arrow.png';
import hero_image from '../Assets/hero_image.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>LEADING RED BRICKS</h2>
        <div>          
          <p>for your</p>
          <p>dream home</p>
        </div>
        <Link to="/redbricks" className="hero-latest-btn">
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="Arrow Icon" />
        </Link>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="Hero Banner" />
      </div>
    </div>
  );
}

export default Hero;
