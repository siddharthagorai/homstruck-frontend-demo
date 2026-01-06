import React, { useContext, useEffect, useRef, useState } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import nav_dropdown from '../Assets/nav_dropdown.png';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const [menu, setMenu] = useState('shop');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalCartItems } = useContext(ShopContext);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsMenuOpen(prev => !prev);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        dropdownRef.current &&
        !menuRef.current.contains(e.target) &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  // Update active menu based on route
  useEffect(() => {
    if (location.pathname.includes('/redbricks')) setMenu('redbricks');
    else if (location.pathname.includes('/stonechips')) setMenu('stonechips');
    else if (location.pathname.includes('/cementbricks')) setMenu('cementbricks');
    else setMenu('shop');
  }, [location.pathname]);

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== '') {
      navigate(`/search/${searchTerm}`);
      setSearchTerm('');
      setIsMenuOpen(false);
    }
  };

  return (
    <div className='navbar'>
      <div className='nav-left'>
        <Link to='/' onClick={() => { setMenu('shop'); setIsMenuOpen(false); }} className='nav-logo'>
          <img src={logo} alt='Homstruck Logo' />
          <p>Homstruck</p>
        </Link>
      </div>

      <ul
        ref={menuRef}
        className={`nav-menu ${isMenuOpen ? 'nav-menu-visible' : ''}`}
      >
        <li className={menu === 'shop' ? 'active' : ''}>
          <Link to='/' onClick={() => { setMenu('shop'); setIsMenuOpen(false); }}>
            Shop
          </Link>
          {menu === 'shop' && <hr />}
        </li>
        <li className={menu === 'redbricks' ? 'active' : ''}>
          <Link to='/redbricks' onClick={() => { setMenu('redbricks'); setIsMenuOpen(false); }}>
            Red Bricks
          </Link>
          {menu === 'redbricks' && <hr />}
        </li>
        <li className={menu === 'stonechips' ? 'active' : ''}>
          <Link to='/stonechips' onClick={() => { setMenu('stonechips'); setIsMenuOpen(false); }}>
            Stone Chips
          </Link>
          {menu === 'stonechips' && <hr />}
        </li>
        <li className={menu === 'cementbricks' ? 'active' : ''}>
          <Link to='/cementbricks' onClick={() => { setMenu('cementbricks'); setIsMenuOpen(false); }}>
            Cement Bricks
          </Link>
          {menu === 'cementbricks' && <hr />}
        </li>
      </ul>

      <img
        ref={dropdownRef}
        onClick={toggleDropdown}
        className={`nav-dropdown ${isMenuOpen ? 'open' : ''}`}
        src={nav_dropdown}
        alt='Menu'
      />

      <form onSubmit={handleSearch} className='nav-search'>
        <input
          type='text'
          placeholder='Search items...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type='submit'>Search</button>
      </form>

      <div className='nav-login-cart'>
        <div className='cart-container'>
          <Link to='/cart'>
            <img src={cart_icon} alt='Cart' />
          </Link>
          <div className='nav-cart-count'>{getTotalCartItems()}</div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
